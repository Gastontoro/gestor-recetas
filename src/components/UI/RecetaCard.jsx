// src/components/UI/RecetaCard.jsx
import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const RecetaCard = ({ receta }) => {
    return (
        <Card className="shadow-sm h-100">
            <Card.Body>
                <Card.Title>{receta.nombre}</Card.Title>
                <Card.Text>
                    {receta.descripcion}
                </Card.Text>
            </Card.Body>
            <Card.Footer>
                <small className="text-muted me-3">
                    Tiempo: {receta.tiempoPreparacion} min
                </small>
                <small className="text-muted">
                    Porciones: {receta.porciones || '-'}
                </small>
                <div className="mt-2">
                    <Button 
                        as={Link} 
                        to={`/receta/${receta.id}`} 
                        variant="primary" 
                        size="sm"
                    >
                        Ver Receta
                    </Button>
                </div>
            </Card.Footer>
        </Card>
    );
};

export default RecetaCard;