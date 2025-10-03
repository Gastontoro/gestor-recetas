// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Spinner, Button } from 'react-bootstrap';
import RecetaCard from '../components/UI/RecetaCard';
import { getRecetas } from '../api/firebase';
import { Link } from 'react-router-dom';

const Home = () => {
    const [recetas, setRecetas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchRecetas = async () => {
        setLoading(true);
        try {
            const data = await getRecetas();
            setRecetas(data);
            setError(null);
        } catch (err) {
            setError("Error al cargar las recetas desde Firebase.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecetas();
    }, []);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" />
                <p>Cargando recetas...</p>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <h1 className="mb-4">Nuestro Recetario 🍽️</h1>
            <Button as={Link} to="/crear" variant="success" className="mb-4">
                + Añadir Nueva Receta
            </Button>
            
            {error && <Alert variant="danger">{error}</Alert>}

            {recetas.length === 0 ? (
                <Alert variant="info">
                    No hay recetas guardadas. ¡Crea la primera!
                </Alert>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {recetas.map(receta => (
                        <Col key={receta.id}>
                            <RecetaCard receta={receta} />
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
};

export default Home;