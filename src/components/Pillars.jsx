import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaFeatherAlt, FaBolt, FaSlidersH, FaLink, FaChartLine, FaCogs } from 'react-icons/fa';

const Pillars = () => {
    const { t } = useTranslation();

    return (
        <section id="pilares" className="pillars">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>{t('pillars.title')}</h2>
                    <p>{t('pillars.subtitle')}</p>
                </div>

                <div className="pillars-container">
                    {/* Pilar 1 - Simplicidade */}
                    <div className="pillar-card fade-in-up">
                        <div className="pillar-icon-wrapper">
                            <div className="pillar-icon">
                                <FaFeatherAlt />
                            </div>
                            <div className="pillar-number">01</div>
                        </div>
                        <h3>{t('pillars.simplicity.title')}</h3>
                        <p className="pillar-tagline">{t('pillars.simplicity.tagline')}</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaLink className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.simplicity.setup.title')}</h4>
                                    <p>{t('pillars.simplicity.setup.description')}</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaCogs className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.simplicity.link.title')}</h4>
                                    <p>{t('pillars.simplicity.link.description')}</p>
                                </div>
                            </div>
                        </div>
                        <div className="pillar-visual simplicidade-visual">
                            <div className="link-demo">
                                <div className="link-step">
                                    <span className="step-number">1</span>
                                    <span>{t('pillars.simplicity.steps.step1')}</span>
                                </div>
                                <div className="link-arrow">→</div>
                                <div className="link-step">
                                    <span className="step-number">2</span>
                                    <span>{t('pillars.simplicity.steps.step2')}</span>
                                </div>
                                <div className="link-arrow">→</div>
                                <div className="link-step active">
                                    <span className="step-number">✓</span>
                                    <span>{t('pillars.simplicity.steps.step3')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pilar 2 - Velocidade */}
                    <div className="pillar-card fade-in-up" style={{ transitionDelay: '0.15s' }}>
                        <div className="pillar-icon-wrapper">
                            <div className="pillar-icon velocidade">
                                <FaBolt />
                            </div>
                            <div className="pillar-number">02</div>
                        </div>
                        <h3>{t('pillars.speed.title')}</h3>
                        <p className="pillar-tagline">{t('pillars.speed.tagline')}</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaChartLine className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.speed.metrics.title')}</h4>
                                    <p>{t('pillars.speed.metrics.description')}</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaBolt className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.speed.alerts.title')}</h4>
                                    <p>{t('pillars.speed.alerts.description')}</p>
                                </div>
                            </div>
                        </div>
                        <div className="pillar-visual velocidade-visual">
                            <div className="realtime-demo">
                                <div className="metric-bar">
                                    <span className="metric-label">{t('pillars.speed.labels.productivity')}</span>
                                    <div className="metric-fill" style={{ width: '87%' }}>
                                        <span className="metric-value">87%</span>
                                    </div>
                                </div>
                                <div className="metric-bar">
                                    <span className="metric-label">{t('pillars.speed.labels.focus')}</span>
                                    <div className="metric-fill secondary" style={{ width: '72%' }}>
                                        <span className="metric-value">72%</span>
                                    </div>
                                </div>
                                <div className="live-indicator">
                                    <span className="live-dot"></span>
                                    <span>{t('pillars.speed.labels.updating')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pilar 3 - Adaptabilidade */}
                    <div className="pillar-card fade-in-up" style={{ transitionDelay: '0.3s' }}>
                        <div className="pillar-icon-wrapper">
                            <div className="pillar-icon adaptabilidade">
                                <FaSlidersH />
                            </div>
                            <div className="pillar-number">03</div>
                        </div>
                        <h3>{t('pillars.adaptability.title')}</h3>
                        <p className="pillar-tagline">{t('pillars.adaptability.tagline')}</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaSlidersH className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.adaptability.alerts.title')}</h4>
                                    <p>{t('pillars.adaptability.alerts.description')}</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaCogs className="feature-icon" />
                                <div>
                                    <h4>{t('pillars.adaptability.scoring.title')}</h4>
                                    <p>{t('pillars.adaptability.scoring.description')}</p>
                                </div>
                            </div>
                        </div>
                        <div className="pillar-visual adaptabilidade-visual">
                            <div className="apps-config">
                                <div className="app-score">
                                    <span className="app-name">VS Code</span>
                                    <div className="score-slider">
                                        <div className="score-fill productive"></div>
                                    </div>
                                    <span className="score-label productive">100</span>
                                </div>
                                <div className="app-score">
                                    <span className="app-name">YouTube</span>
                                    <div className="score-slider">
                                        <div className="score-fill neutral"></div>
                                    </div>
                                    <span className="score-label neutral">50</span>
                                </div>
                                <div className="app-score">
                                    <span className="app-name">Pinterest</span>
                                    <div className="score-slider">
                                        <div className="score-fill unproductive"></div>
                                    </div>
                                    <span className="score-label unproductive">150</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pillars;
