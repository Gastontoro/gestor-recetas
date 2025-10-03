// src/components/Layout/Footer.jsx
import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer className="bg-light text-center text-lg-start mt-5 py-3">
            <Container>
                <p className="text-center mb-0 text-muted">
                    © {new Date().getFullYear()} Gestor de Recetas | Proyecto React CRUD con Firebase
                </p>
            </Container>
        </footer>
    );
};

export default Footer;