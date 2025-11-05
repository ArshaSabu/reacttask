import React, { useState } from 'react'
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate()
    const [loginUser, setLoginUser] = useState({ email: '', password: '' })

    const handleLogin = (e)=>{
        const storedUser = JSON.parse(localStorage.getItem('user'))
        if(storedUser && storedUser.email == loginUser.email && storedUser.password == loginUser.password){
            alert("Login successfull")
            navigate('/dashboard')
        }else{
            alert("Incorrect email or password")
        }
    }
    return (
        <>
            <Container fluid className="vh-100 d-flex justify-content-center align-items-center bg-light">
                <Row className="w-100 justify-content-center">
                    <Col xs={10} sm={8} md={6} lg={4}>
                        <Card className="shadow p-4">
                            <h2 className="text-center mb-4">Login</h2>

                            <Form onSubmit={handleLogin}>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter your email" value={loginUser.email} onChange={(e)=> setLoginUser({...loginUser,email:e.target.value})}/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Enter your password" value={loginUser.password} onChange={(e)=> setLoginUser({...loginUser,password:e.target.value})} />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button variant="success">Login</Button>
                                </div>
                            </Form>

                            <p className="text-center mt-3">
                                Don’t have an account?{" "}
                                <Link to="/register" className="text-decoration-none">
                                    Register
                                </Link>
                            </p>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default Login;

