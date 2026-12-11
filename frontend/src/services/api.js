const RAW_BASE = import.meta.env.VITE_API_BASE_URL || '';
export const API_BASE_URL = RAW_BASE.replace(/\/+$/, '');

export function resolveAssetUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return API_BASE_URL ? `${API_BASE_URL}${url}` : url;
  }
  return url;
}

const TOKEN_KEY = 'sharath_cms_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const headers = new Headers(options.headers || {});
  const token = getToken();

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const isFormData = options.body instanceof FormData;
  if (!isFormData && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    const message =
      (data && (data.detail || data.message)) ||
      `Request failed with status ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  // Public
  getPortfolio: () => request('/api/portfolio', { cache: 'no-store' }),
  getProjectBySlug: (slug) => request(`/api/projects/${encodeURIComponent(slug)}`, { cache: 'no-store' }),
  sendContactMessage: (payload) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  trackAnalytics: (payload) =>
    fetch(`${API_BASE_URL}/api/analytics/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => null),

  // Auth
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  getMe: () => request('/api/auth/me'),

  // Admin Dashboard & Analytics & Inbox
  getDashboardStats: () => request('/api/admin/dashboard/stats'),
  getAnalyticsSummary: () => request('/api/admin/analytics'),
  resetAnalytics: () => request('/api/admin/analytics', { method: 'DELETE' }),
  listInboxMessages: (statusFilter) =>
    request(`/api/admin/inbox${statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : ''}`),
  updateInboxMessageStatus: (id, status) =>
    request(`/api/admin/inbox/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteInboxMessage: (id) =>
    request(`/api/admin/inbox/${id}`, { method: 'DELETE' }),

  // Admin Profile & Social
  getAdminProfile: () => request('/api/admin/profile'),
  updateAdminProfile: (payload) =>
    request('/api/admin/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  listSocialLinks: () => request('/api/admin/social-links'),
  createSocialLink: (payload) =>
    request('/api/admin/social-links', { method: 'POST', body: JSON.stringify(payload) }),
  updateSocialLink: (id, payload) =>
    request(`/api/admin/social-links/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSocialLink: (id) =>
    request(`/api/admin/social-links/${id}`, { method: 'DELETE' }),

  // Admin Experience
  listExperience: () => request('/api/admin/experience'),
  createExperience: (payload) =>
    request('/api/admin/experience', { method: 'POST', body: JSON.stringify(payload) }),
  updateExperience: (id, payload) =>
    request(`/api/admin/experience/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteExperience: (id) =>
    request(`/api/admin/experience/${id}`, { method: 'DELETE' }),

  // Admin Skills & Categories
  listSkillCategories: () => request('/api/admin/skill-categories'),
  createSkillCategory: (payload) =>
    request('/api/admin/skill-categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateSkillCategory: (id, payload) =>
    request(`/api/admin/skill-categories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSkillCategory: (id) =>
    request(`/api/admin/skill-categories/${id}`, { method: 'DELETE' }),
  listSkills: () => request('/api/admin/skills'),
  createSkill: (payload) =>
    request('/api/admin/skills', { method: 'POST', body: JSON.stringify(payload) }),
  updateSkill: (id, payload) =>
    request(`/api/admin/skills/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSkill: (id) => request(`/api/admin/skills/${id}`, { method: 'DELETE' }),

  // Admin Projects
  listAdminProjects: () => request('/api/admin/projects'),
  createProject: (payload) =>
    request('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/api/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  togglePublishProject: (id) =>
    request(`/api/admin/projects/${id}/toggle-publish`, { method: 'PATCH' }),
  toggleFeaturedProject: (id) =>
    request(`/api/admin/projects/${id}/toggle-featured`, { method: 'PATCH' }),
  deleteProject: (id) => request(`/api/admin/projects/${id}`, { method: 'DELETE' }),

  // Admin Education
  listEducation: () => request('/api/admin/education'),
  createEducation: (payload) =>
    request('/api/admin/education', { method: 'POST', body: JSON.stringify(payload) }),
  updateEducation: (id, payload) =>
    request(`/api/admin/education/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteEducation: (id) => request(`/api/admin/education/${id}`, { method: 'DELETE' }),

  // Admin Certifications
  listCertifications: () => request('/api/admin/certifications'),
  createCertification: (payload) =>
    request('/api/admin/certifications', { method: 'POST', body: JSON.stringify(payload) }),
  updateCertification: (id, payload) =>
    request(`/api/admin/certifications/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCertification: (id) =>
    request(`/api/admin/certifications/${id}`, { method: 'DELETE' }),

  // Admin Settings
  getAdminSettings: () => request('/api/admin/settings'),
  updateAdminSettings: (payload) =>
    request('/api/admin/settings', { method: 'PUT', body: JSON.stringify(payload) }),

  // Admin Media
  listMedia: (fileType) =>
    request(`/api/admin/media${fileType ? `?file_type=${encodeURIComponent(fileType)}` : ''}`),
  uploadImage: (file, altText = '') => {
    const fd = new FormData();
    fd.append('file', file);
    if (altText) fd.append('alt_text', altText);
    return request('/api/admin/media/upload-image', { method: 'POST', body: fd });
  },
  uploadResume: (file) => {
    const fd = new FormData();
    fd.append('file', file);
    return request('/api/admin/media/upload-resume', { method: 'POST', body: fd });
  },
  deleteMedia: (id) => request(`/api/admin/media/${id}`, { method: 'DELETE' }),
};
