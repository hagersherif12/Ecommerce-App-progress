import { NavLink, Route, Routes } from 'react-router-dom'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Nav from 'react-bootstrap/Nav'
import Row from 'react-bootstrap/Row'
import AdminCategoriesPage from './AdminCategoriesPage'
import AdminProductsPage from './AdminProductsPage'

export default function AdminDashboard() {
  return (
    <Row className="g-3">
      <Col md={3}>
        <Card className="shadow-sm">
          <Card.Body>
            <div className="fw-bold mb-2">Admin</div>
            <Nav className="flex-column">
              <Nav.Link as={NavLink} to="/admin/categories">
                Categories
              </Nav.Link>
              <Nav.Link as={NavLink} to="/admin/products">
                Products
              </Nav.Link>
            </Nav>
          </Card.Body>
        </Card>
      </Col>

      <Col md={9}>
        <Routes>
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="*" element={<AdminCategoriesPage />} />
        </Routes>
      </Col>
    </Row>
  )
}

