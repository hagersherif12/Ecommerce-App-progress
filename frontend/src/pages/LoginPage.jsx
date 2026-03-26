import { useState } from 'react'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      setLoading(true)
      const res = await api.post('/api/auth/login', { email, password })
      const payload = res.data?.data
      login({ user: payload.user, token: payload.token })
      navigate('/products')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <Card className="auth-card w-100 shadow-sm">
        <Row className="g-0">
          <Col md={6} className="d-none d-md-block auth-image" style={{ backgroundImage: "url('/design/design-1.png')" }} />
          <Col md={6}>
            <Card.Body className="p-4 p-md-5">
              <h2 className="mb-2">Sign In</h2>
              <p className="text-muted mb-4">
                Don&apos;t have an account yet? <Link to="/register">Sign Up</Link>
              </p>
              {error ? <Alert variant="danger">{error}</Alert> : null}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Your username or email address</Form.Label>
                  <Form.Control
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    required
                  />
                </Form.Group>

                <Button type="submit" disabled={loading} className="w-100" variant="primary">
                  {loading ? 'Logging in...' : 'Sign In'}
                </Button>
              </Form>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

