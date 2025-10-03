// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import RecetaDetalle from './pages/RecetaDetalle';
import RecetaUpsert from './pages/RecetaUpsert';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css'; // Para estilos personalizados

function App() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    {/* Ruteo estático: Listado */}
                    <Route path="/" element={<Home />} />
                    
                    {/* Ruteo estático: Creación */}
                    <Route path="/crear" element={<RecetaUpsert />} />
                    
                    {/* Ruteo dinámico: Detalle */}
                    <Route path="/receta/:id" element={<RecetaDetalle />} />
                    
                    {/* Ruteo dinámico: Edición */}
                    <Route path="/editar/:id" element={<RecetaUpsert />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;