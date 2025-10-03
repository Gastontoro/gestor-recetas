// src/components/Forms/RecetaForm.jsx
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';

// `initialData` se usará para la edición, `onSubmit` es la función CRUD (Crear/Actualizar)
const RecetaForm = ({ initialData = {}, onSubmit, isEditing = false }) => {
    const { 
        register, 
        handleSubmit, 
        reset, 
        formState: { errors, isSubmitting, isSubmitSuccessful } 
    } = useForm({
        defaultValues: initialData // Esto precarga el formulario para edición
    });

    // Resetear el formulario después de una creación exitosa
    useEffect(() => {
        if (isSubmitSuccessful && !isEditing) {
            reset({ nombre: '', tiempoPreparacion: '', descripcion: '', ingredientes: '', instrucciones: '' });
        }
    }, [isSubmitSuccessful, isEditing, reset]);

    const submitHandler = (data) => {
        // Asegurarse de que tiempoPreparacion sea un número
        data.tiempoPreparacion = parseInt(data.tiempoPreparacion, 10);
        
        // La función onSubmit viene de la página (crear o editar)
        onSubmit(data); 
    };

    return (
        <Form onSubmit={handleSubmit(submitHandler)}>
            {/* Campo Nombre */}
            <Form.Group className="mb-3" controlId="formNombre">
                <Form.Label>Nombre de la Receta</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Ej. Pasta Carbonara"
                    {...register("nombre", { required: "El nombre es obligatorio" })}
                    isInvalid={!!errors.nombre}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.nombre?.message}
                </Form.Control.Feedback>
            </Form.Group>

            {/* Campo Tiempo de Preparación */}
            <Row className="mb-3">
                <Form.Group as={Col} controlId="formTiempo">
                    <Form.Label>Tiempo de Prep. (min)</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Ej. 30"
                        {...register("tiempoPreparacion", { 
                            required: "El tiempo es obligatorio",
                            min: { value: 1, message: "Debe ser al menos 1 minuto" }
                        })}
                        isInvalid={!!errors.tiempoPreparacion}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.tiempoPreparacion?.message}
                    </Form.Control.Feedback>
                </Form.Group>
            
                {/* Campo Porciones */}
                <Form.Group as={Col} controlId="formPorciones">
                    <Form.Label>Porciones</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Ej. 4"
                        {...register("porciones", { 
                            min: { value: 1, message: "Mínimo 1 porción" }
                        })}
                        isInvalid={!!errors.porciones}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.porciones?.message}
                    </Form.Control.Feedback>
                </Form.Group>
            </Row>

            {/* Campo Descripción */}
            <Form.Group className="mb-3" controlId="formDescripcion">
                <Form.Label>Descripción</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Breve descripción del plato"
                    {...register("descripcion", { required: "La descripción es obligatoria" })}
                    isInvalid={!!errors.descripcion}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.descripcion?.message}
                </Form.Control.Feedback>
            </Form.Group>

            {/* Campo Ingredientes */}
            <Form.Group className="mb-3" controlId="formIngredientes">
                <Form.Label>Ingredientes (separados por coma o salto de línea)</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={4}
                    {...register("ingredientes", { required: "Los ingredientes son obligatorios" })}
                    isInvalid={!!errors.ingredientes}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.ingredientes?.message}
                </Form.Control.Feedback>
            </Form.Group>

            {/* Campo Instrucciones */}
            <Form.Group className="mb-3" controlId="formInstrucciones">
                <Form.Label>Instrucciones</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={6}
                    {...register("instrucciones", { required: "Las instrucciones son obligatorias" })}
                    isInvalid={!!errors.instrucciones}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.instrucciones?.message}
                </Form.Control.Feedback>
            </Form.Group>

            <Button variant="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : isEditing ? 'Actualizar Receta' : 'Crear Receta'}
            </Button>
            
            {isSubmitSuccessful && !isEditing && (
                <Alert variant="success" className="mt-3">
                    Receta creada con éxito!
                </Alert>
            )}
        </Form>
    );
};

export default RecetaForm;