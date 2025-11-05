import React, { useState } from 'react'
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';

function Register() {

    const navigate = useNavigate()
    const [user, setUser] = useState({ email: '', password: '' })

    const handleRegister = ()=>{
        localStorage.setItem('user',JSON.stringify(user))
        alert('Registered Successfully')
        navigate('/login')
    }

    return (
        <>
            <Container fluid className="vh-100 d-flex justify-content-center align-items-center bg-light">
                <Row className="w-100 justify-content-center">
                    <Col xs={10} sm={8} md={6} lg={4}>
                        <Card className="shadow p-4">
                            <h2 className="text-center mb-4">Register</h2>

                            <Form onSubmit={handleRegister}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter your email"
                                        value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter your password"
                                       value={user.password} onChange={(e)=> setUser({...user, password: e.target.value})}
                                        required
                                    />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button variant="primary" type="submit">
                                        Register
                                    </Button>
                                </div>
                            </Form>

                            <p className="text-center mt-3">
                                Already have an account?{" "}
                                <Link to="/login" className="text-decoration-none">
                                    Login
                                </Link>
                            </p>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default Register
