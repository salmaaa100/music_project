function getCookie(name) {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.split('=')[1]) : null
}

async function ensureCsrfToken() {
  let token = getCookie('csrftoken')
  if (!token) {
    await fetch('/api/auth/csrf/', { credentials: 'include' })
    token = getCookie('csrftoken')
  }
  return token
}

async function apiRequest(path, { method = 'GET', body } = {}) {
  const headers = {}
  const isWrite = method !== 'GET' && method !== 'HEAD'

  if (isWrite) {
    const csrfToken = await ensureCsrfToken()
    if (csrfToken) {
      headers['X-CSRFToken'] = csrfToken
    }
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(path, {
    method,
    headers,
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.error || 'Something went wrong.')
    error.status = response.status
    throw error
  }

  return data
}

export function fetchCurrentUser() {
  return apiRequest('/api/auth/me/')
}

export function registerAccount({ username, email, password, progress, profile }) {
  return apiRequest('/api/auth/register/', {
    method: 'POST',
    body: { username, email, password, progress, profile },
  })
}

export function loginAccount({ username, password }) {
  return apiRequest('/api/auth/login/', {
    method: 'POST',
    body: { username, password },
  })
}

export function logoutAccount() {
  return apiRequest('/api/auth/logout/', { method: 'POST' })
}

export function syncProgressToServer(progress) {
  return apiRequest('/api/progress/', {
    method: 'PUT',
    body: { progress },
  })
}

export function syncProfileToServer(profile) {
  return apiRequest('/api/profile/', {
    method: 'PUT',
    body: { profile },
  })
}
