import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Attach JWT token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login:    (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me:       ()     => api.get('/auth/me'),
  getUsers: ()     => api.get('/auth/users'),
}

// ── Projects ─────────────────────────────────────────────────────────────────
export const projectApi = {
  getAll:   ()         => api.get('/projects'),
  getById:  (id)       => api.get(`/projects/${id}`),
  create:   (data)     => api.post('/projects', data),
  update:   (id, data) => api.put(`/projects/${id}`, data),
  delete:   (id)       => api.delete(`/projects/${id}`),
}

// ── Progress ─────────────────────────────────────────────────────────────────
export const progressApi = {
  getAll:        ()         => api.get('/progress'),
  getByProject:  (pid)      => api.get(`/progress/project/${pid}`),
  getByDeveloper:(did)      => api.get(`/progress/developer/${did}`),
  submit:        (data)     => api.post('/progress', data),
  update:        (id, data) => api.put(`/progress/${id}`, data),
  delete:        (id)       => api.delete(`/progress/${id}`),
}

// ── Reports ──────────────────────────────────────────────────────────────────
export const reportApi = {
  summary:          () => api.get('/reports/summary'),
  projectsOverview: () => api.get('/reports/projects-overview'),
  progressOverview: () => api.get('/reports/progress-overview'),
}

export default api
