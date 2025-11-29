import React from 'react';

const Navbar = () => {
    return (
        <nav style={{ position: 'absolute', top: 0, left: 0, width: '100%', padding: '20px 0', zIndex: 100 }}>
            <div class="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div class="logo" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#fff' }}>
                    AI<span style={{ color: 'var(--color-primary)' }}>Monitor</span>
                </div>
                <div class="nav-links" style={{ display: 'flex', gap: '30px' }}>
                    <a href="#beneficios">Benefícios</a>
                    <a href="#como-funciona">Como Funciona</a>
                    <a href="#planos">Planos</a>
                </div>
                <a href="#contato" class="btn btn-outline" style={{ padding: '8px 20px', fontSize: '0.8rem' }}>Login</a>
            </div>
        </nav>
    );
};

export default Navbar;
