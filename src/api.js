import axios from 'axios'

const http = axios.create({
  withCredentials: true,   // send the login cookie with every request
  withXSRFToken: true,     // send the CSRF token Sanctum needs
  headers: { Accept: 'application/json' },
})

export default {
  csrf: () => http.get('/sanctum/csrf-cookie'),
  login: (email, password) => http.post('/api/login', { email, password }),
  logout: () => http.post('/api/logout'),
  me: () => http.get('/api/me'),

  getPrices: (params) => http.get('/api/prices', { params }),
  lookupAddress: (code) => http.get(`/api/addresses/${code}`),
  issuePolicy: (data) => http.post('/api/policies', data),
  listPolicies: (params) => http.get('/api/policies', { params }),
  getPolicy: (id) => http.get(`/api/policies/${id}`),
  refreshPolicy: (id) => http.post(`/api/policies/${id}/refresh`),
  getReport: () => http.get('/api/reports/agents'),
}