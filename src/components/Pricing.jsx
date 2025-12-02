import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaCheck, FaRocket } from 'react-icons/fa';

const Pricing = () => {
    const { t } = useTranslation();

    const examples = [
        { count: 10, price: 29 },
        { count: 50, price: 145 },
        { count: 100, price: 290 },
        { count: 500, price: 1450 }
    ];

    return (
        <section id="planos" className="pricing">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>{t('pricing.title')}</h2>
                    <p>{t('pricing.subtitle')}</p>
                </div>

                <div className="pay-per-use-container fade-in-up">
                    <div className="pay-per-use-card">
                        <div className="ppu-header">
                            <div className="ppu-icon">
                                <FaRocket />
                            </div>
                            <h3>{t('pricing.model')}</h3>
                            <p className="ppu-subtitle">{t('pricing.modelSubtitle')}</p>
                        </div>

                        <div className="ppu-pricing">
                            <div className="ppu-price">
                                <span className="currency">{t('pricing.currency')}</span>
                                <span className="amount">{t('pricing.price')}</span>
                                <span className="period">{t('pricing.period')}</span>
                            </div>
                            <p className="ppu-note">{t('pricing.note')}</p>
                        </div>

                        <div className="ppu-features">
                            <h4>{t('pricing.featuresTitle')}</h4>
                            <ul>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.monitoring')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.dashboard')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.alerts')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.scoring')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.reports')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.support')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.unlimited')}</li>
                                <li><FaCheck className="check-icon" /> {t('pricing.features.cancel')}</li>
                            </ul>
                        </div>

                        <div className="ppu-examples">
                            <h4>{t('pricing.examplesTitle')}</h4>
                            <div className="examples-grid">
                                {examples.map((example, index) => (
                                    <div key={index} className={`example-item ${index === 3 ? 'highlight' : ''}`}>
                                        <span className="example-users">{example.count} {t('pricing.examples.collaborators')}</span>
                                        <span className="example-price">{t('pricing.currency')} {example.price.toLocaleString()}{t('pricing.examples.perMonth')}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button className="btn btn-primary btn-lg ppu-cta">
                            {t('pricing.cta')}
                        </button>
                        <p className="ppu-guarantee">{t('pricing.guarantee')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
