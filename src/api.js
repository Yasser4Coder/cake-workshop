// API base URL. Default: production backend. Set VITE_API_URL to empty string or http://localhost:3001 for local/dev proxy.
const API_URL = import.meta.env.VITE_API_URL ?? 'https://silvereye.soslawdz.com'

export async function getRegistrationStatus() {
  const res = await fetch(`${API_URL}/api/register/status`)
  if (!res.ok) throw new Error('Failed to get status')
  return res.json()
}

export async function submitRegistration(data) {
  const res = await fetch(`${API_URL}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'Registration failed')
  }
  return res.json()
}

export async function login(email, password) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'Login failed')
  }
  return res.json()
}

export async function getRegistrations(token) {
  const res = await fetch(`${API_URL}/api/registrations`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    if (res.status === 401) throw new Error('Unauthorized')
    throw new Error('Failed to load registrations')
  }
  return res.json()
}

export async function deleteRegistration(id, token) {
  const res = await fetch(`${API_URL}/api/registrations/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'Failed to delete')
  }
  return res.json()
}
