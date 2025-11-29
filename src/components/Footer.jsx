import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div class="container">
                <div class="footer-content">
                    <div class="logo" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#fff' }}>
                        AI<span style={{ color: 'var(--color-primary)' }}>Monitor</span>
                    </div>
                    <div class="footer-links">
                        <a href="#">Sobre</a>
                        <a href="#">Privacidade</a>
                        <a href="#">Termos</a>
                        <a href="#">Contato</a>
                    </div>
                </div>
                <div class="copyright">
                    &copy; 2025 AIMonitor. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
