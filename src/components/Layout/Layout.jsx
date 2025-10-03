// src/components/Layout/Layout.jsx
import React from 'react';
import AppNavbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <>
            <AppNavbar />
            <main style={{ minHeight: '80vh' }}>
                {children}
            </main>
            <Footer />
        </>
    );
};

export default Layout;