import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import { Link, useParams } from 'react-router-dom'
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

export default function ProductDetailsPage() {
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [item, setItem] = useState(null)

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        setLoading(true)
        const res = await api.get(`/api/products/${id}`)
        if (!alive) return
        setItem(res.data?.data || null)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner />
      </div>
    )
  }

  if (!item) {
    return (
      <Card className="p-4">
        <div className="mb-3 fw-bold">Product not found</div>
        <Button as={Link} to="/products" variant="secondary">
          Back to products
        </Button>
      </Card>
    )
  }

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2 className="mb-0">Product</h2>
          <div className="text-muted">
            {item.categoryId?.name ? `Category: ${item.categoryId.name}` : '—'}
          </div>
        </div>
        <Button as={Link} to="/products" variant="outline-dark">
          Back
        </Button>
      </div>

      <Row className="g-3">
        <Col md={6}>
          <Card className="product-card overflow-hidden">
            <div className="ratio ratio-4x3 product-thumb">
              <img
                src={item.image ? item.image : PLACEHOLDER}
                alt={item.name}
                style={{ objectFit: 'cover' }}
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER
                }}
              />
            </div>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="product-card">
            <Card.Body>
              <h3 className="mb-2">{item.name}</h3>
              <div className="fw-bold fs-4 mb-2">${Number(item.price || 0).toFixed(2)}</div>
              <div className="text-muted mb-3">{item.description || 'No description'}</div>
              <Button variant="dark" className="mb-3">Add to cart</Button>
              <div className="small text-muted">
                Created by: {item.createdBy?.name ? item.createdBy.name : '—'}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}

