import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
    const { t } = useTranslation();
    
    return (
        <nav style={{ position: 'absolute', top: 0, left: 0, width: '100%', padding: '20px 0', zIndex: 100 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="logo" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#fff' }}>
                    Desk<span style={{ color: 'var(--color-primary)' }}>Time</span>
                </div>
                <div className="nav-links" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <a href="#pilares">{t('navbar.howItWorks')}</a>
                    <a href="#planos">{t('navbar.plans')}</a>
                    <LanguageSelector />
                </div>
                <a href="#contato" className="btn btn-outline" style={{ padding: '8px 20px', fontSize: '0.8rem' }}>{t('navbar.login')}</a>
            </div>
        </nav>
    );
};

export default Navbar;
