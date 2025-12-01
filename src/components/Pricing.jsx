import React from 'react';
import { FaCheck, FaRocket } from 'react-icons/fa';

const Pricing = () => {
    return (
        <section id="planos" className="pricing">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>Pague Apenas Pelo <span className="text-primary">Que Usar</span></h2>
                    <p>Sem planos fixos, sem surpresas. Você paga conforme sua equipe cresce.</p>
                </div>

                <div className="pay-per-use-container fade-in-up">
                    <div className="pay-per-use-card">
                        <div className="ppu-header">
                            <div className="ppu-icon">
                                <FaRocket />
                            </div>
                            <h3>Modelo Pay-Per-Use</h3>
                            <p className="ppu-subtitle">Flexibilidade total para sua empresa</p>
                        </div>

                        <div className="ppu-pricing">
                            <div className="ppu-price">
                                <span className="currency">R$</span>
                                <span className="amount">2,90</span>
                                <span className="period">/colaborador/mês</span>
                            </div>
                            <p className="ppu-note">Cobrança mensal baseada no uso real</p>
                        </div>

                        <div className="ppu-features">
                            <h4>Tudo incluído, sem taxas escondidas:</h4>
                            <ul>
                                <li><FaCheck className="check-icon" /> Monitoramento completo de atividades</li>
                                <li><FaCheck className="check-icon" /> Dashboard em tempo real</li>
                                <li><FaCheck className="check-icon" /> Alertas personalizados ilimitados</li>
                                <li><FaCheck className="check-icon" /> Configuração de pontuação por app</li>
                                <li><FaCheck className="check-icon" /> Relatórios detalhados</li>
                                <li><FaCheck className="check-icon" /> Suporte prioritário</li>
                                <li><FaCheck className="check-icon" /> Sem limite de colaboradores</li>
                                <li><FaCheck className="check-icon" /> Cancele quando quiser</li>
                            </ul>
                        </div>

                        <div className="ppu-examples">
                            <h4>Exemplos de custo mensal:</h4>
                            <div className="examples-grid">
                                <div className="example-item">
                                    <span className="example-users">10 colaboradores</span>
                                    <span className="example-price">R$ 29/mês</span>
                                </div>
                                <div className="example-item">
                                    <span className="example-users">50 colaboradores</span>
                                    <span className="example-price">R$ 145/mês</span>
                                </div>
                                <div className="example-item">
                                    <span className="example-users">100 colaboradores</span>
                                    <span className="example-price">R$ 290/mês</span>
                                </div>
                                <div className="example-item highlight">
                                    <span className="example-users">500 colaboradores</span>
                                    <span className="example-price">R$ 1.450/mês</span>
                                </div>
                            </div>
                        </div>

                        <button className="btn btn-primary btn-lg ppu-cta">
                            Começar Agora
                        </button>
                        <p className="ppu-guarantee">Experimente grátis por 14 dias. Sem cartão de crédito.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
