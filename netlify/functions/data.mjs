import { getPortfolioData, jsonResponse } from './_store.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return jsonResponse({ ok: true });
  }

  try {
    const data = await getPortfolioData();
    if (!data) {
      return jsonResponse({ initialized: false, data: null });
    }

    // Never expose private inbox messages to public visitors
    const publicData = {
      profile: data.profile || null,
      projects: data.projects || null,
      deletedProjectIds: data.deletedProjectIds || [],
      blogs: data.blogs || null,
      deletedBlogIds: data.deletedBlogIds || [],
      tools: data.tools || null,
      thoughts: data.thoughts || null,
    };

    return jsonResponse({ initialized: true, data: publicData });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Failed to read portfolio data' }, 500);
  }
};
