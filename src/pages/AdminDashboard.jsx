import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRegistrations, deleteRegistration } from '../api'
import { ADMIN_TOKEN_KEY } from './AdminLogin'
import '../assets/css/styles.css'

export default function AdminDashboard() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const navigate = useNavigate()
  const token = localStorage.getItem(ADMIN_TOKEN_KEY)

  const loadList = () => {
    if (!token) return
    getRegistrations(token)
      .then(setList)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (!token) {
      navigate('/admin/login', { replace: true })
      return
    }
    loadList()
  }, [token, navigate])

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY)
    navigate('/admin/login', { replace: true })
  }

  const formatDate = (d) => {
    if (!d) return '—'
    const date = new Date(d)
    return date.toLocaleString()
  }

  const handleDelete = async (id) => {
    if (!token || !window.confirm('Remove this registration?')) return
    setDeletingId(id)
    try {
      await deleteRegistration(id, token)
      setList((prev) => prev.filter((r) => r._id !== id))
    } catch (err) {
      setError(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  if (!token) return null

  return (
    <div className="admin-page">
      <div className="admin-dashboard">
        <header className="admin-header">
          <h1>Registrations ({list.length}/{8})</h1>
          <button type="button" className="admin-logout" onClick={handleLogout}>
            Log out
          </button>
        </header>
        {loading && <p className="admin-loading">Loading…</p>}
        {error && <p className="admin-error">{error}</p>}
        {!loading && !error && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Experience</th>
                  <th>Goal</th>
                  <th>Heard about</th>
                  <th>Allergies</th>
                  <th>Updates</th>
                  <th>Notes</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr>
                    <td colSpan={11}>No registrations yet</td>
                  </tr>
                ) : (
                  list.map((row, i) => (
                    <tr key={row._id}>
                      <td>{i + 1}</td>
                      <td>{row.name}</td>
                      <td>{row.email}</td>
                      <td>{row.experience || '—'}</td>
                      <td>{row.goal || '—'}</td>
                      <td>{row.hearAbout || '—'}</td>
                      <td>{row.allergies || '—'}</td>
                      <td>{row.futureUpdates ? 'Yes' : 'No'}</td>
                      <td>{row.notes || '—'}</td>
                      <td>{formatDate(row.createdAt)}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => handleDelete(row._id)}
                          disabled={deletingId === row._id}
                          title="Delete registration"
                        >
                          {deletingId === row._id ? '…' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
