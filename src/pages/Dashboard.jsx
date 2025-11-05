import React from "react";
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

function Dashboard() {

    const backgroundStyle = {
    backgroundImage: "url('https://img.freepik.com/free-vector/watercolor-soft-earth-tones-background_23-2151155668.jpg?semt=ais_hybrid&w=740&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    color: "white",
    position: "relative",
  };
    return (
        <>
            <div style={backgroundStyle}>
                <div className="d-flex justify-content-end p-4">
                    <Button variant="danger" className="fw-bold shadow">
                        Logout
                    </Button>
                </div>

                <Container className="d-flex flex-column justify-content-center align-items-center text-center h-100">
                    <h1 className="display-4 fw-bold mb-3 text-danger">Welcome user</h1>
                </Container>
            </div>
        </>

    );
}

export default Dashboard;

