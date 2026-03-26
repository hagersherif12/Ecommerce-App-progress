import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <>
      <section className="hero-card mb-4" style={{ backgroundImage: "url('/design/design-7.png')" }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="h2 text-white mb-3">Transform Your Space, Elevate Your Life</h1>
          <p className="mb-3">VisioCreate is a gift and decorations store. Explore modern furniture and decor.</p>
          <Button as={Link} to="/products" variant="light">
            Shop now
          </Button>
        </div>
      </section>

      <Row className="g-3 mb-4">
        <Col md={6}>
          <div className="category-tile">
            <img src="/design/design-1.png" alt="Living room" />
          </div>
        </Col>
        <Col md={6}>
          <div className="category-tile">
            <img src="/design/design-5.png" alt="Bedroom" />
          </div>
        </Col>
      </Row>

      <Card className="newsletter border-0 mb-4">
        <Card.Body className="p-4 p-md-5">
          <Row className="align-items-center">
            <Col md={7}>
              <h3 className="mb-2">Join Our Newsletter</h3>
              <p className="text-muted mb-0">Sign up for deals, new products, and inspiration.</p>
            </Col>
            <Col md={5}>
              <Form className="d-flex gap-2 mt-3 mt-md-0">
                <Form.Control placeholder="Email address" />
                <Button variant="dark">Sign up</Button>
              </Form>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <footer className="footer-dark rounded-3">
        <Row className="px-3">
          <Col md={6}>VisioCreate. Gifts and decorations store</Col>
          <Col md={6} className="text-md-end mt-2 mt-md-0">
            Home | Shop | Product | Contact
          </Col>
        </Row>
      </footer>
    </>
  )
}

