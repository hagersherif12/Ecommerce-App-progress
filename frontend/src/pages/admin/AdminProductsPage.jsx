import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import Table from 'react-bootstrap/Table'
import { api } from '../../api/client'
import { useToast } from '../../ui/ToastContext'

export default function AdminProductsPage() {
  const { push } = useToast()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [editingId, setEditingId] = useState('')

  const [imageFile, setImageFile] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = async () => {
    const [p, c] = await Promise.all([api.get('/api/products'), api.get('/api/categories')])
    setProducts(p.data?.data || [])
    setCategories(c.data?.data || [])
  }

  useEffect(() => {
    load().catch(() => {})
  }, [])

  const resetForm = () => {
    setEditingId('')
    setName('')
    setDescription('')
    setPrice('')
    setCategoryId('')
    setImageFile(null)
  }

  const startEdit = (product) => {
    setEditingId(product._id)
    setName(product.name || '')
    setDescription(product.description || '')
    setPrice(String(product.price ?? ''))
    setCategoryId(product.categoryId?._id || '')
    setImageFile(null)
  }

  const create = async (e) => {
    e.preventDefault()
    try {
      setBusy(true)
      const res = await api.post('/api/products', {
        name,
        description,
        price: Number(price),
        categoryId,
      })

      const created = res.data?.data

      if (created?._id && imageFile) {
        const fd = new FormData()
        fd.append('image', imageFile)
        await api.post(`/api/products/${created._id}/upload-image`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      }

      resetForm()
      await load()
      push({ title: 'Success', message: 'Product created', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Create failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  const update = async (e) => {
    e.preventDefault()
    try {
      setBusy(true)
      await api.put(`/api/products/${editingId}`, {
        name,
        description,
        price: Number(price),
        categoryId,
      })

      if (imageFile) {
        const fd = new FormData()
        fd.append('image', imageFile)
        await api.post(`/api/products/${editingId}/upload-image`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      }

      resetForm()
      await load()
      push({ title: 'Success', message: 'Product updated', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Update failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id) => {
    try {
      setBusy(true)
      await api.delete(`/api/products/${id}`)
      await load()
      push({ title: 'Success', message: 'Product deleted', variant: 'success' })
    } catch (err) {
      push({ title: 'Error', message: err?.response?.data?.message || 'Delete failed', variant: 'danger' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h4 className="mb-3">Products</h4>

        <Form onSubmit={editingId ? update : create} className="mb-4">
          <Row className="g-2">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Price</Form.Label>
                <Form.Control
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  type="number"
                  step="0.01"
                  min="0"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
                  <option value="" disabled>
                    Select category...
                  </option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Image (optional)</Form.Label>
                <Form.Control
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group>
                <Form.Label>Description</Form.Label>
                <Form.Control
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  as="textarea"
                  rows={2}
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <div className="d-flex gap-2">
                <Button type="submit" disabled={busy}>
                  {editingId ? 'Update product' : 'Create product'}
                </Button>
                {editingId ? (
                  <Button type="button" variant="outline-secondary" onClick={resetForm} disabled={busy}>
                    Cancel
                  </Button>
                ) : null}
              </div>
            </Col>
          </Row>
        </Form>

        <Table responsive bordered hover className="mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th style={{ width: 140 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td className="fw-semibold">{p.name}</td>
                <td className="text-muted">{p.categoryId?.name || '—'}</td>
                <td className="fw-semibold">${Number(p.price || 0).toFixed(2)}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    disabled={busy}
                    className="me-2"
                    onClick={() => startEdit(p)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    disabled={busy}
                    onClick={() => remove(p._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  No products yet
                </td>
              </tr>
            ) : null}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  )
}

