// src/pages/RecetaDetalle.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Alert, Spinner, Button, Row, Col } from 'react-bootstrap';
import { getRecetaById, deleteReceta } from '../api/firebase';

const RecetaDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [receta, setReceta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchReceta = async () => {
        try {
            const data = await getRecetaById(id);
            setReceta(data);
            setLoading(false);
        } catch (err) {
            setError("No se encontró la receta o hubo un error de conexión.");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReceta();
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta receta?')) {
            try {
                await deleteReceta(id);
                alert('Receta eliminada con éxito.');
                navigate('/'); // Volver a la página principal después de eliminar
            } catch (err) {
                setError("Error al eliminar la receta.");
                console.error(err);
            }
        }
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" />
                <p>Cargando receta...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">{error}</Alert>
                <Button onClick={() => navigate('/')}>Volver al Inicio</Button>
            </Container>
        );
    }

    // Procesa los ingredientes e instrucciones (asumiendo texto plano o separados por línea)
    const ingredientesList = receta.ingredientes.split('\n').filter(i => i.trim() !== '');
    const instruccionesList = receta.instrucciones.split('\n').filter(i => i.trim() !== '');

    return (
        <Container className="mt-4">
            <h1 className="mb-4">{receta.nombre}</h1>
            <p className="lead text-muted">{receta.descripcion}</p>

            <Row className="mb-4">
                <Col md={6}>
                    <p><strong>Tiempo de Preparación:</strong> {receta.tiempoPreparacion} minutos</p>
                </Col>
                <Col md={6}>
                    <p><strong>Porciones:</strong> {receta.porciones || 'No especificado'}</p>
                </Col>
            </Row>

            <h2>Ingredientes</h2>
            <ul className="list-group mb-4">
                {ingredientesList.map((ing, index) => (
                    <li key={index} className="list-group-item">{ing}</li>
                ))}
            </ul>

            <h2>Instrucciones</h2>
            <ol className="list-group list-group-numbered mb-5">
                {instruccionesList.map((inst, index) => (
                    <li key={index} className="list-group-item">{inst}</li>
                ))}
            </ol>
            
            {/* Botones de acción */}
            <div className="d-flex justify-content-end mb-5">
                <Button 
                    as={Link} 
                    to={`/editar/${receta.id}`} 
                    variant="warning" 
                    className="me-2"
                >
                    Editar
                </Button>
                <Button 
                    variant="danger" 
                    onClick={handleDelete}
                >
                    Eliminar
                </Button>
            </div>

            <Button onClick={() => navigate('/')} variant="outline-secondary">
                ← Volver al Listado
            </Button>
        </Container>
    );
};

export default RecetaDetalle;