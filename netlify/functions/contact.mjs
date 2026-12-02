import {
  getPortfolioData,
  setPortfolioData,
  sendTelegramMessage,
  escapeTg,
  jsonResponse,
} from './_store.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return jsonResponse({ ok: true });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !subject || !message) {
      return jsonResponse({ error: 'Barcha maydonlarni to‘ldiring' }, 400);
    }

    const msgObj = {
      id: 'm_' + Date.now(),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      name,
      email,
      subject,
      message,
    };

    // Save to Netlify Blobs inbox
    const existing = (await getPortfolioData()) || {};
    const inbox = Array.isArray(existing.inbox) ? existing.inbox : [];
    inbox.unshift(msgObj);
    await setPortfolioData({ ...existing, inbox });

    // Send instant Telegram notification
    const tgText = [
      '📩 <b>Yangi xabar (abbosov.dev)</b>',
      '',
      `👤 <b>Ism:</b> ${escapeTg(name)}`,
      `📬 <b>Aloqa:</b> ${escapeTg(email)}`,
      `📌 <b>Mavzu:</b> ${escapeTg(subject)}`,
      `💬 <b>Xabar:</b>\n${escapeTg(message)}`,
      '',
      `🕒 <code>${msgObj.date} UTC</code>`,
    ].join('\n');

    const tgResult = await sendTelegramMessage(tgText);

    return jsonResponse({
      ok: true,
      message: msgObj,
      telegramSent: Boolean(tgResult && tgResult.ok),
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Server error' }, 500);
  }
};
