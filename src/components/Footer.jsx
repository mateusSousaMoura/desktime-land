import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="logo" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#fff' }}>
                        <span style={{ color: 'var(--color-primary)' }}>Desk</span>Time
                    </div>
                    <div className="footer-links">
                        <a href="#">{t('footer.about')}</a>
                        <a href="#">{t('footer.privacy')}</a>
                        <a href="#">{t('footer.terms')}</a>
                        <a href="#">{t('footer.contact')}</a>
                    </div>
                </div>
                <div className="copyright">
                    {t('footer.copyright')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
