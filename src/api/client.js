// The careers API is HTTPS at this host. astraloom.pro cannot call
// http://179.197.86.236:5000 from the browser, and Hostinger will not proxy it.
const HTTPS_API = 'https://api.astraloom.pro/api'
const configuredBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

function resolveApiBase() {
  const httpsPage = typeof window !== 'undefined' && window.location.protocol === 'https:'
  const rawIp = /^https?:\/\/(?:\d{1,3}\.){3}\d{1,3}:5000(?:\/api)?$/.test(configuredBase)
  const stale = configuredBase.includes('sslip.io')
  const sameOrigin = configuredBase === '' || configuredBase === '/api' || configuredBase === 'https://astraloom.pro/api'
  if (httpsPage && (rawIp || sameOrigin || stale)) return HTTPS_API
  return configuredBase || '/api'
}

const API_BASE = resolveApiBase()

const TOKEN_KEY = 'astraloom_admin_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

export function isTokenValid(token = getToken()) {
  if (!token) return false
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now()
  } catch {
    return false
  }
}

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { Accept: 'application/json' }
  if (body && !(body instanceof FormData)) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Could not reach the server. Please check your connection and try again.', 0)
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    // fall through to the status check below
  }

  if (!response.ok || data?.success === false) {
    if (auth && response.status === 401) {
      clearToken()
      window.dispatchEvent(new Event('astraloom:logout'))
    }
    throw new ApiError(data?.error || `Request failed (${response.status})`, response.status, data?.details)
  }
  return data
}

const qs = (params = {}) => {
  const search = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') search.set(k, String(v))
  }
  const s = search.toString()
  return s ? `?${s}` : ''
}

// ---------- Public ----------
export async function getJobs(params) {
  return (await request(`/jobs${qs(params)}`)).data
}

export async function getJob(slug) {
  return (await request(`/jobs/${encodeURIComponent(slug)}`)).data
}

export async function getDepartments() {
  return (await request('/departments')).data
}

// formData must contain the applicant fields plus a `resume` file.
export async function applyToJob(jobId, formData) {
  return (await request(`/jobs/${jobId}/apply`, { method: 'POST', body: formData })).data
}

export async function applyOpen(formData) {
  return (await request('/applications', { method: 'POST', body: formData })).data
}

// ---------- Auth ----------
export async function login(email, password) {
  const { data } = await request('/auth/login', { method: 'POST', body: { email, password } })
  setToken(data.token)
  return data.admin
}

export async function getMe() {
  return (await request('/auth/me', { auth: true })).data
}

export function logout() {
  const token = getToken()
  clearToken()
  if (token) {
    fetch(`${API_BASE}/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } }).catch(() => {})
  }
  window.dispatchEvent(new Event('astraloom:logout'))
}

// ---------- Admin ----------
export async function getStats(params) {
  return (await request(`/admin/stats${qs(params)}`, { auth: true })).data
}

export async function adminListJobs(params) {
  return (await request(`/admin/jobs${qs(params)}`, { auth: true })).data
}

export async function adminCreateJob(job) {
  return (await request('/admin/jobs', { method: 'POST', body: job, auth: true })).data
}

export async function adminUpdateJob(id, changes) {
  return (await request(`/admin/jobs/${id}`, { method: 'PATCH', body: changes, auth: true })).data
}

export async function adminDeleteJob(id) {
  return request(`/admin/jobs/${id}`, { method: 'DELETE', auth: true })
}

export async function adminDuplicateJob(id) {
  return (await request(`/admin/jobs/${id}/duplicate`, { method: 'POST', auth: true })).data
}

export async function adminListUsers() {
  return (await request('/admin/users', { auth: true })).data
}

export async function adminCreateUser(user) {
  return (await request('/admin/users', { method: 'POST', body: user, auth: true })).data
}

export async function adminUpdateUser(id, changes) {
  return (await request(`/admin/users/${id}`, { method: 'PATCH', body: changes, auth: true })).data
}

// Returns { data, pagination }
export async function adminListApplications(params) {
  return request(`/admin/applications${qs(params)}`, { auth: true })
}

export async function adminGetApplication(id) {
  return (await request(`/admin/applications/${id}`, { auth: true })).data
}

export async function adminUpdateApplication(id, changes) {
  return (await request(`/admin/applications/${id}`, { method: 'PATCH', body: changes, auth: true })).data
}

export async function adminDeleteApplication(id) {
  return (await request(`/admin/applications/${id}`, { method: 'DELETE', auth: true })).data
}

// The file is private, so the browser has to carry the admin token.
export async function fetchResume(id) {
  const token = getToken()
  let response
  try {
    response = await fetch(`${API_BASE}/admin/applications/${id}/resume`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
  } catch {
    throw new ApiError('Could not reach the server. Please check your connection and try again.', 0)
  }

  if (!response.ok) {
    if (response.status === 401) {
      clearToken()
      window.dispatchEvent(new Event('astraloom:logout'))
    }
    let message = `Request failed (${response.status})`
    try {
      const data = await response.json()
      if (data?.error) message = data.error
    } catch {
      // The failure may not be JSON.
    }
    throw new ApiError(message, response.status)
  }

  const headerType = (response.headers.get('Content-Type') || '').split(';')[0].trim()
  const blob = await response.blob()
  const match = /filename="([^"]+)"/.exec(response.headers.get('Content-Disposition') || '')
  const mimeType = headerType || blob.type
  const file = mimeType && blob.type !== mimeType ? new Blob([blob], { type: mimeType }) : blob
  return { blob: file, fileName: match?.[1] || 'resume', mimeType }
}

export function saveResumeFile(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName || 'resume'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

function resumeExtension(fileName) {
  const match = /\.[a-z0-9]+$/i.exec(fileName || '')
  return match ? match[0].toLowerCase() : ''
}

/** Suggested download name like Zona_resume.pdf for every file type. */
export function resumeSuggestedName(applicantName, originalFileName) {
  const ext = resumeExtension(originalFileName)
  const base =
    String(applicantName || 'applicant')
      .replace(/[^\w\s.-]+/g, '')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 80) || 'applicant'
  return `${base}_resume${ext}`
}

/** Opens a real Save As picker when the browser supports it; otherwise falls back to download. */
export async function saveResumeAs(blob, fileName) {
  const name = fileName || 'resume'
  if (typeof window.showSaveFilePicker === 'function') {
    try {
      const ext = resumeExtension(name)
      const handle = await window.showSaveFilePicker({
        suggestedName: name,
        ...(ext
          ? {
              types: [
                {
                  description: 'Resume',
                  accept: { [blob.type || 'application/octet-stream']: [ext] },
                },
              ],
            }
          : {}),
      })
      const writable = await handle.createWritable()
      await writable.write(blob)
      await writable.close()
      return
    } catch (err) {
      if (err?.name === 'AbortError') return
      // Fall through to the classic download path.
    }
  }
  saveResumeFile(blob, name)
}

export async function downloadResume(id, { applicantName } = {}) {
  const file = await fetchResume(id)
  await saveResumeAs(file.blob, resumeSuggestedName(applicantName, file.fileName))
}
