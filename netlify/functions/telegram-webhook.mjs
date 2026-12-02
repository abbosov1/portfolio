import {
  getPortfolioData,
  setPortfolioData,
  sendTelegramMessage,
  escapeTg,
  jsonResponse,
} from './_store.mjs';

function buildHelpText() {
  return [
    '🤖 <b>abbosov.dev — Telegram CMS Bot</b>',
    '',
    'Quyidagi buyruqlar orqali saytdagi ma’lumotlarni real vaqtda o‘zgartirishingiz mumkin:',
    '',
    '📊 <code>/stats</code> — Sayt statistikasi',
    '📩 <code>/inbox</code> — So‘nggi 5 ta xabar',
    '',
    '💡 <b>Fikr qo‘shish:</b>',
    '<code>/thought Teg | Fikringiz matni</code>',
    '',
    '🚀 <b>Loyiha qo‘shish:</b>',
    '<code>/project Nomi | Kategoriya | Stack1, Stack2 | Tavsif | https://github.com/...</code>',
    '<i>(Kategoriyalar: AI/ML, Backend, Web, Mobile, Bots)</i>',
    '',
    '📝 <b>Blog qo‘shish:</b>',
    '<code>/blog Sarlavha | Kategoriya | Qisqa izoh | To‘liq matn</code>',
    '<i>(Kategoriyalar: Lifehack, AI/ML, Backend, DevLog)</i>',
    '',
    '👤 <b>Profil matnini o‘zgartirish:</b>',
    '<code>/setbio Abbosov Muhammadjon | Middle Full-stack Developer | Tashkent, Uzbekistan</code>',
    '',
    '🖼 <b>Profil rasmini almashtirish:</b>',
    'Botga rasm yuboring va izohiga (caption) <code>/avatar</code> deb yozing.',
    '',
    '🗑 <b>O‘chirish (oxirgi qo‘shilganlarni ko‘rish uchun /list):</b>',
    '<code>/list</code> — ID larni ko‘rish',
    '<code>/del_thought ID</code>',
    '<code>/del_project ID</code>',
    '<code>/del_blog ID</code>',
  ].join('\n');
}

async function downloadTelegramPhotoAsDataUrl(fileId) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const infoRes = await fetch(`https://api.telegram.org/bot${token}/getFile?file_id=${encodeURIComponent(fileId)}`);
  const info = await infoRes.json();
  if (!info.ok || !info.result?.file_path) {
    throw new Error('Telegram faylini olib bo‘lmadi');
  }

  const fileUrl = `https://api.telegram.org/file/bot${token}/${info.result.file_path}`;
  const imgRes = await fetch(fileUrl);
  const arrayBuf = await imgRes.arrayBuffer();
  const base64 = Buffer.from(arrayBuf).toString('base64');
  const ext = info.result.file_path.split('.').pop()?.toLowerCase() || 'jpg';
  const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
  return `data:${mime};base64,${base64}`;
}

export default async (req) => {
  if (req.method !== 'POST') {
    return jsonResponse({ ok: true, status: 'Telegram webhook active' });
  }

  try {
    const update = await req.json();
    const msg = update.message;
    if (!msg) return jsonResponse({ ok: true });

    const allowedChatId = String(process.env.TELEGRAM_CHAT_ID || '').trim();
    const incomingChatId = String(msg.chat?.id || '');

    // Strict owner-only access check
    if (!allowedChatId || incomingChatId !== allowedChatId) {
      return jsonResponse({ ok: true, ignored: true });
    }

    const data = (await getPortfolioData()) || {};
    const text = String(msg.text || '').trim();
    const caption = String(msg.caption || '').trim();

    // 1. Photo upload with /avatar caption
    if (Array.isArray(msg.photo) && msg.photo.length > 0 && caption.toLowerCase().startsWith('/avatar')) {
      try {
        // Pick medium-high resolution photo (keeps payload fast and crisp)
        const bestPhoto = msg.photo[Math.min(msg.photo.length - 1, 2)];
        const dataUrl = await downloadTelegramPhotoAsDataUrl(bestPhoto.file_id);
        const profile = {
          name: data.profile?.name || 'Abbosov Muhammadjon',
          role: data.profile?.role || 'Middle Full-stack Developer',
          location: data.profile?.location || 'Tashkent, Uzbekistan',
          avatar: dataUrl,
        };
        await setPortfolioData({ ...data, profile });
        await sendTelegramMessage('✅ Profil rasmi muvaffaqiyatli yangilandi! Saytni yangilab ko‘ring.');
      } catch (err) {
        await sendTelegramMessage(`❌ Rasmni saqlashda xatolik: ${escapeTg(err.message)}`);
      }
      return jsonResponse({ ok: true });
    }

    if (!text) return jsonResponse({ ok: true });

    // 2. /start or /help
    if (text === '/start' || text === '/help') {
      await sendTelegramMessage(buildHelpText());
      return jsonResponse({ ok: true });
    }

    // 3. /stats
    if (text === '/stats') {
      const summary = [
        '📊 <b>abbosov.dev Statistikasi</b>',
        '',
        `🚀 Loyihalar: <b>${(data.projects || []).length}</b>`,
        `📝 Bloglar: <b>${(data.blogs || []).length}</b>`,
        `💡 Fikrlar: <b>${(data.thoughts || []).length}</b>`,
        `📩 Inbox xabarlar: <b>${(data.inbox || []).length}</b>`,
      ].join('\n');
      await sendTelegramMessage(summary);
      return jsonResponse({ ok: true });
    }

    // 4. /inbox
    if (text === '/inbox') {
      const inbox = (data.inbox || []).slice(0, 5);
      if (!inbox.length) {
        await sendTelegramMessage('📭 Hozircha inboxda xabar yo‘q.');
      } else {
        const lines = inbox.map(
          (m, i) =>
            `${i + 1}. <b>${escapeTg(m.name)}</b> (${escapeTg(m.email)})\n📌 ${escapeTg(m.subject)}\n💬 ${escapeTg(m.message)}\n🕒 <code>${m.date}</code>`
        );
        await sendTelegramMessage(`📩 <b>So‘nggi xabarlar:</b>\n\n${lines.join('\n\n')}`);
      }
      return jsonResponse({ ok: true });
    }

    // 5. /list
    if (text === '/list') {
      const pList = (data.projects || []).slice(0, 5).map((p) => `• <code>${p.id}</code> — ${escapeTg(p.name)}`).join('\n') || 'Yo‘q';
      const bList = (data.blogs || []).slice(0, 5).map((b) => `• <code>${b.id}</code> — ${escapeTg(b.title)}`).join('\n') || 'Yo‘q';
      const tList = (data.thoughts || []).slice(0, 5).map((th) => `• <code>${th.id}</code> — #${escapeTg(th.tag)}`).join('\n') || 'Yo‘q';

      await sendTelegramMessage(
        `📋 <b>Oxirgi 5 ta yozuv ID lari:</b>\n\n<b>Projects:</b>\n${pList}\n\n<b>Blogs:</b>\n${bList}\n\n<b>Thoughts:</b>\n${tList}`
      );
      return jsonResponse({ ok: true });
    }

    // 6. /thought Tag | Text
    if (text.startsWith('/thought ')) {
      const parts = text.slice(9).split('|').map((s) => s.trim());
      if (parts.length < 2 || !parts[0] || !parts[1]) {
        await sendTelegramMessage('❗ Format: <code>/thought Teg | Fikr matni</code>');
        return jsonResponse({ ok: true });
      }
      const thoughts = Array.isArray(data.thoughts) ? data.thoughts : [];
      const item = {
        id: 'th_' + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        tag: parts[0],
        text: parts.slice(1).join(' | '),
      };
      thoughts.unshift(item);
      await setPortfolioData({ ...data, thoughts });
      await sendTelegramMessage(`✅ Yangi fikr saytga qo‘shildi!\nID: <code>${item.id}</code>`);
      return jsonResponse({ ok: true });
    }

    // 7. /project Name | Category | Stack1, Stack2 | Desc | RepoUrl
    if (text.startsWith('/project ')) {
      const parts = text.slice(9).split('|').map((s) => s.trim());
      if (parts.length < 4) {
        await sendTelegramMessage('❗ Format: <code>/project Nomi | Kategoriya | Stack1, Stack2 | Tavsif | RepoURL</code>');
        return jsonResponse({ ok: true });
      }
      const [name, category, stackStr, desc, repo = ''] = parts;
      const projects = Array.isArray(data.projects) ? data.projects : [];
      const item = {
        id: 'p_' + Date.now(),
        featured: true,
        name,
        category: category || 'Web',
        metric: 'Active',
        status: 'Active',
        badge: category || 'Web',
        repo,
        stack: stackStr.split(',').map((s) => s.trim()).filter(Boolean),
        summary: { uz: desc, en: desc },
        details: { uz: desc, en: desc },
      };
      projects.unshift(item);
      await setPortfolioData({ ...data, projects });
      await sendTelegramMessage(`✅ Yangi loyiha qo‘shildi: <b>${escapeTg(name)}</b>\nID: <code>${item.id}</code>`);
      return jsonResponse({ ok: true });
    }

    // 8. /blog Title | Category | Excerpt | Content
    if (text.startsWith('/blog ')) {
      const parts = text.slice(6).split('|').map((s) => s.trim());
      if (parts.length < 4) {
        await sendTelegramMessage('❗ Format: <code>/blog Sarlavha | Kategoriya | Qisqa izoh | To‘liq matn</code>');
        return jsonResponse({ ok: true });
      }
      const [title, category, excerpt, ...contentParts] = parts;
      const blogs = Array.isArray(data.blogs) ? data.blogs : [];
      const item = {
        id: 'b_' + Date.now(),
        title,
        category: category || 'DevLog',
        readTime: '4 min',
        date: new Date().toISOString().slice(0, 10),
        excerpt,
        content: contentParts.join(' | '),
        code: '',
      };
      blogs.unshift(item);
      await setPortfolioData({ ...data, blogs });
      await sendTelegramMessage(`✅ Yangi maqola chop etildi: <b>${escapeTg(title)}</b>\nID: <code>${item.id}</code>`);
      return jsonResponse({ ok: true });
    }

    // 9. /setbio Name | Role | Location
    if (text.startsWith('/setbio ')) {
      const parts = text.slice(8).split('|').map((s) => s.trim());
      if (parts.length < 3) {
        await sendTelegramMessage('❗ Format: <code>/setbio Ism | Lavozim | Manzil</code>');
        return jsonResponse({ ok: true });
      }
      const profile = {
        avatar: data.profile?.avatar || 'assets/avatar.jpg',
        name: parts[0],
        role: parts[1],
        location: parts[2],
      };
      await setPortfolioData({ ...data, profile });
      await sendTelegramMessage(`✅ Profil yangilandi:\n<b>${escapeTg(profile.name)}</b>\n${escapeTg(profile.role)}\n${escapeTg(profile.location)}`);
      return jsonResponse({ ok: true });
    }

    // 10. Delete commands
    if (text.startsWith('/del_thought ')) {
      const id = text.slice(13).trim();
      const thoughts = (data.thoughts || []).filter((item) => item.id !== id);
      await setPortfolioData({ ...data, thoughts });
      await sendTelegramMessage(`🗑 Fikr o‘chirildi: <code>${escapeTg(id)}</code>`);
      return jsonResponse({ ok: true });
    }

    if (text.startsWith('/del_project ')) {
      const id = text.slice(13).trim();
      const projects = (data.projects || []).filter((item) => item.id !== id);
      await setPortfolioData({ ...data, projects });
      await sendTelegramMessage(`🗑 Loyiha o‘chirildi: <code>${escapeTg(id)}</code>`);
      return jsonResponse({ ok: true });
    }

    if (text.startsWith('/del_blog ')) {
      const id = text.slice(10).trim();
      const blogs = (data.blogs || []).filter((item) => item.id !== id);
      await setPortfolioData({ ...data, blogs });
      await sendTelegramMessage(`🗑 Maqola o‘chirildi: <code>${escapeTg(id)}</code>`);
      return jsonResponse({ ok: true });
    }

    await sendTelegramMessage('❓ Noma’lum buyruq. Ro‘yxatni ko‘rish uchun /help yozing.');
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('Telegram webhook error:', err);
    return jsonResponse({ ok: true });
  }
};
