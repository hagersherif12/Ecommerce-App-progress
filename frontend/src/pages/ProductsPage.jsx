import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import { Link } from 'react-router-dom'
import { api } from '../api/client'

const PLACEHOLDER =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
      <rect width="100%" height="100%" fill="#f1f3f5"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#868e96" font-family="Arial, sans-serif" font-size="28">
        No Image
      </text>
    </svg>`
  )

export default function ProductsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchText, setSearchText] = useState('')
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(9)
  const [pages, setPages] = useState(1)

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        setLoading(true)
        const res = await api.get('/api/products', {
          params: {
            page,
            limit,
            q: q || undefined,
          },
        })
        if (!alive) return
        setItems(res.data?.data || [])
        setPages(res.data?.pages || 1)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [page, q])

  const onSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setQ(searchText.trim())
  }

  return (
    <>
      <section className="shop-hero mb-4" style={{ backgroundImage: "url('/design/design-2.png')" }}>
        <div className="text-center">
          <h2 className="mb-1">Shop Page</h2>
          <p className="text-muted mb-0">Let's design the place you always imagined.</p>
        </div>
      </section>

      <Form onSubmit={onSearch} className="mb-3">
        <Row className="g-2 align-items-center">
          <Col md="4">
            <Form.Control
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search product name..."
            />
          </Col>
          <Col md="2">
            <Form.Select>
              <option>All categories</option>
            </Form.Select>
          </Col>
          <Col md="2">
            <Button type="submit" className="w-100" disabled={loading}>
              Search
            </Button>
          </Col>
          <Col md="2">
            <Button
              type="button"
              className="w-100"
              variant="outline-secondary"
              disabled={loading && !q}
              onClick={() => {
                setSearchText('')
                setPage(1)
                setQ('')
              }}
            >
              Clear
            </Button>
          </Col>
          <Col md="2" className="text-end small text-muted">
            Sort by
          </Col>
        </Row>
      </Form>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner />
        </div>
      ) : (
        <>
          <Row xs={1} md={3} className="g-3">
            {items.map((p) => (
            <Col key={p._id}>
              <Card className="h-100 product-card">
                <div className="ratio ratio-4x3 product-thumb">
                  <img
                    src={p.image ? p.image : PLACEHOLDER}
                    alt={p.name}
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.src = PLACEHOLDER
                    }}
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <div className="small text-success fw-semibold mb-2">NEW</div>
                  <Card.Title className="mb-1 h6">{p.name}</Card.Title>
                  <div className="text-muted small mb-2">
                    {p.categoryId?.name ? `Category: ${p.categoryId.name}` : '—'}
                  </div>
                  <div className="fw-bold mb-3">${Number(p.price || 0).toFixed(2)}</div>
                  <Button as={Link} to={`/products/${p._id}`} className="mt-auto" variant="dark">
                    View details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <div className="text-muted small">
              Page <strong>{page}</strong> of <strong>{pages}</strong>
            </div>
            <div className="d-flex gap-2">
              <Button
                variant="outline-secondary"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </Button>
              <Button
                variant="outline-secondary"
                disabled={page >= pages}
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

