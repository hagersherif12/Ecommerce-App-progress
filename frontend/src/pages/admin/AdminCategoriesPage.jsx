import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Table from 'react-bootstrap/Table'
import { api } from '../../api/client'
import { useToast } from '../../ui/ToastContext'

export default function AdminCategoriesPage() {
  const { push } = useToast()
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [editingId, setEditingId] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => {
    const res = await api.get('/api/categories')
    setItems(res.data?.data || [])
  }

  useEffect(() => {
    load().catch(() => {})
  }, [])

  const create = async (e) => {
    e.preventDefault()
    try {
      setBusy(true)
      await api.post('/api/categories', { name, description })
      setName('')
      setDescription('')
      await load()
      push({ title: 'Success', message: 'Category created', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Create failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  const startEdit = (category) => {
    setEditingId(category._id)
    setName(category.name || '')
    setDescription(category.description || '')
  }

  const cancelEdit = () => {
    setEditingId('')
    setName('')
    setDescription('')
  }

  const update = async (e) => {
    e.preventDefault()
    try {
      setBusy(true)
      await api.put(`/api/categories/${editingId}`, { name, description })
      cancelEdit()
      await load()
      push({ title: 'Success', message: 'Category updated', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Update failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id) => {
    try {
      setBusy(true)
      await api.delete(`/api/categories/${id}`)
      await load()
      push({ title: 'Success', message: 'Category deleted', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Delete failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Categories</h4>
        </div>

        <Form onSubmit={editingId ? update : create} className="mb-3">
          <Form.Group className="mb-2">
            <Form.Label>Name</Form.Label>
            <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Description</Form.Label>
            <Form.Control
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              as="textarea"
              rows={2}
            />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit" disabled={busy}>
              {editingId ? 'Update' : 'Create'}
            </Button>
            {editingId ? (
              <Button type="button" variant="outline-secondary" onClick={cancelEdit} disabled={busy}>
                Cancel
              </Button>
            ) : null}
          </div>
        </Form>

        <Table responsive bordered hover className="mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th style={{ width: 140 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c._id}>
                <td className="fw-semibold">{c.name}</td>
                <td className="text-muted">{c.description || '—'}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    disabled={busy}
                    className="me-2"
                    onClick={() => startEdit(c)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    disabled={busy}
                    onClick={() => remove(c._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center text-muted py-4">
                  No categories yet
                </td>
              </tr>
            ) : null}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  )
}

