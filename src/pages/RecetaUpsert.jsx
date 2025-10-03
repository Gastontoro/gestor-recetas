// src/pages/RecetaUpsert.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Alert, Spinner } from 'react-bootstrap';
import RecetaForm from '../components/Forms/RecetaForm';
import { addReceta, updateReceta, getRecetaById } from '../api/firebase';

const RecetaUpsert = () => {
    const { id } = useParams(); // Para edición
    const navigate = useNavigate();
    const isEditing = !!id; // True si hay 'id' en la URL
    
    const [loading, setLoading] = useState(isEditing);
    const [recetaData, setRecetaData] = useState(null);
    const [error, setError] = useState(null);

    // 1. Lógica para obtener datos en caso de Edición
    useEffect(() => {
        if (isEditing) {
            const fetchReceta = async () => {
                try {
                    const data = await getRecetaById(id);
                    // Firestore guarda tiempoPrep como number. Convertir a string para input type="number"
                    setRecetaData({ ...data, tiempoPreparacion: String(data.tiempoPreparacion) });
                    setLoading(false);
                } catch (err) {
                    setError("Error al cargar la receta.");
                    setLoading(false);
                }
            };
            fetchReceta();
        }
    }, [id, isEditing]);

    // 2. Función de envío (maneja Crear y Actualizar)
    const handleSubmit = async (data) => {
        setError(null);
        try {
            if (isEditing) {
                await updateReceta(id, data);
                alert('Receta actualizada con éxito!');
                navigate(`/receta/${id}`);
            } else {
                const newId = await addReceta(data);
                // No navegamos, dejamos el mensaje de éxito del formulario
                // navigate(`/receta/${newId}`); // Opcional: Navegar al detalle
            }
        } catch (err) {
            setError(isEditing ? "Error al actualizar la receta." : "Error al crear la receta.");
            console.error(err);
        }
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" />
                <p>Cargando datos de la receta...</p>
            </Container>
        );
    }

    const title = isEditing ? `Editar Receta: ${recetaData?.nombre || id}` : "Crear Nueva Receta";

    return (
        <Container className="mt-4">
            <h1>{title}</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            
            <RecetaForm 
                initialData={recetaData || {}}
                onSubmit={handleSubmit}
                isEditing={isEditing}
            />
        </Container>
    );
};

export default RecetaUpsert;