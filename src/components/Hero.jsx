import React from 'react';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { t } = useTranslation();
    
    const handleScrollDown = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    return (
        <section className="hero">
            <div className="hero-bg"></div>
            <div className="container hero-content">
                <div className="hero-text fade-in-up">
                    <h1>
                        <span className="text-primary">DeskTime</span> {(() => {
                            const title = t('hero.title').replace('DeskTime ', '');
                            const words = title.split(' ');
                            const lastWord = words[words.length - 1];
                            const rest = words.slice(0, -1).join(' ');
                            return (
                                <>
                                    {rest} <span className="text-secondary">{lastWord}</span>
                                </>
                            );
                        })()}
                    </h1>
                    <p>
                        {t('hero.subtitle')}
                    </p>
                    <div className="hero-cta">
                        <a href="#planos" className="btn btn-primary">{t('hero.ctaSubscribe')}</a>
                        <button onClick={handleScrollDown} className="btn btn-outline">{t('hero.ctaDetails')}</button>
                    </div>
                </div>
                <div className="hero-visual fade-in-up" style={{ transitionDelay: '0.2s' }}>
                    <div className="tech-orb"></div>
                    {/* 3D/Futuristic Illustration Placeholder using CSS */}
                    <div
                        style={{ position: 'relative', width: '100%', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div
                            style={{ width: '300px', height: '180px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,245,233,0.3)', borderRadius: '10px', backdropFilter: 'blur(10px)', transform: 'rotateY(-20deg) rotateX(10deg)', position: 'absolute', zIndex: 2, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
                            {/* Fake UI */}
                            <div
                                style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '10px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></div>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></div>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div
                                    style={{ height: '8px', width: '60%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '10px' }}>
                                </div>
                                <div
                                    style={{ height: '8px', width: '80%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '10px' }}>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                    <div
                                        style={{ height: '60px', flex: 1, background: 'linear-gradient(to top, rgba(0,245,233,0.2), transparent)', borderBottom: '2px solid var(--color-secondary)' }}>
                                    </div>
                                    <div
                                        style={{ height: '40px', flex: 1, background: 'linear-gradient(to top, rgba(255,140,66,0.2), transparent)', borderBottom: '2px solid var(--color-primary)' }}>
                                    </div>
                                    <div
                                        style={{ height: '70px', flex: 1, background: 'linear-gradient(to top, rgba(0,245,233,0.2), transparent)', borderBottom: '2px solid var(--color-secondary)' }}>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            style={{ width: '280px', height: '160px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,140,66,0.3)', borderRadius: '10px', position: 'absolute', transform: 'translate(40px, 40px) rotateY(-20deg) rotateX(10deg)', zIndex: 1 }}>
                        </div>
                    </div>
                    <div className="tech-grid"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
