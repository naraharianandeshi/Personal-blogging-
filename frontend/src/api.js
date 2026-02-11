/**
 * API client for Blog Community backend
 */
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh on 401
api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem('refresh');
      if (refresh) {
        try {
          const { data } = await axios.post(`${API_BASE}/auth/refresh/`, { refresh });
          localStorage.setItem('access', data.access);
          original.headers.Authorization = `Bearer ${data.access}`;
          return api(original);
        } catch {
          localStorage.removeItem('access');
          localStorage.removeItem('refresh');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(err);
  }
);

export const auth = {
  login: (username, password) =>
    api.post('/auth/login/', { username, password }).then((r) => r.data),
  register: (data) =>
    api.post('/auth/register/', data).then((r) => r.data),
  me: () => api.get('/auth/me/').then((r) => r.data),
};

export const posts = {
  list: () => api.get('/posts/').then((r) => r.data),
  get: (slug) => api.get(`/posts/${slug}/`).then((r) => r.data),
  create: (data) => {
    const form = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'cover_image') {
        if (v) form.append(k, v);
      } else if (k === 'published') {
        form.append(k, v ? 'true' : 'false');
      } else if (v != null && v !== '') {
        form.append(k, v);
      }
    });
    return api.post('/posts/', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
  update: (slug, data) => {
    const form = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'cover_image') {
        if (v) form.append(k, v);
      } else if (k === 'published') {
        form.append(k, v ? 'true' : 'false');
      } else if (v != null && v !== '') {
        form.append(k, v);
      }
    });
    return api.patch(`/posts/${slug}/`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
  delete: (slug) => api.delete(`/posts/${slug}/`),
  save: (slug) => api.post(`/posts/${slug}/save/`).then((r) => r.data),
};

export const users = {
  profile: (username) => api.get(`/users/${username}/`).then((r) => r.data),
  posts: (username) => api.get(`/users/${username}/posts/`).then((r) => r.data),
  follow: (userId) => api.post(`/users/${userId}/follow/`).then((r) => r.data),
  myPosts: () => api.get('/users/me/posts/').then((r) => r.data),
  savedPosts: () => api.get('/users/me/saved/').then((r) => r.data),
  feed: () => api.get('/users/me/feed/').then((r) => r.data),
  updateProfile: (data) => {
    const form = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (v != null && v !== '') form.append(k, v);
    });
    return api.patch('/users/me/profile/', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
};

export const contact = {
  send: (payload) => api.post('/contact/', payload).then((r) => r.data),
};

export default api;
