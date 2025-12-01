import React from 'react';
import { FaFeatherAlt, FaBolt, FaSlidersH, FaLink, FaChartLine, FaCogs } from 'react-icons/fa';

const Pillars = () => {
    return (
        <section id="pilares" className="pillars">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>Os <span className="text-secondary">Três Pilares</span> do DeskTime</h2>
                    <p>Uma solução completa construída sobre fundamentos sólidos</p>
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
                        <h3>Simplicidade</h3>
                        <p className="pillar-tagline">Zero complicação, máxima eficiência</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaLink className="feature-icon" />
                                <div>
                                    <h4>Configuração em Segundos</h4>
                                    <p>Aplicação ultra-leve com download e configurações mínimas para o colaborador. Nada de processos burocráticos.</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaCogs className="feature-icon" />
                                <div>
                                    <h4>Link Único por Colaborador</h4>
                                    <p>O gestor gera um link exclusivo, o colaborador acessa e pronto — já está sendo monitorado. Simples assim.</p>
                                </div>
                            </div>
                        </div>
                        <div className="pillar-visual simplicidade-visual">
                            <div className="link-demo">
                                <div className="link-step">
                                    <span className="step-number">1</span>
                                    <span>Gestor gera link</span>
                                </div>
                                <div className="link-arrow">→</div>
                                <div className="link-step">
                                    <span className="step-number">2</span>
                                    <span>Colaborador acessa</span>
                                </div>
                                <div className="link-arrow">→</div>
                                <div className="link-step active">
                                    <span className="step-number">✓</span>
                                    <span>Monitorando!</span>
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
                        <h3>Velocidade</h3>
                        <p className="pillar-tagline">Dados em tempo real, decisões instantâneas</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaChartLine className="feature-icon" />
                                <div>
                                    <h4>Métricas ao Vivo</h4>
                                    <p>Todas as métricas de produtividade são atualizadas em tempo real. Acompanhe o desempenho da sua equipe no momento em que acontece.</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaBolt className="feature-icon" />
                                <div>
                                    <h4>Alertas Instantâneos</h4>
                                    <p>Receba notificações imediatamente quando algo precisa da sua atenção. Sem delays, sem surpresas no fim do dia.</p>
                                </div>
                            </div>
                        </div>
                        <div className="pillar-visual velocidade-visual">
                            <div className="realtime-demo">
                                <div className="metric-bar">
                                    <span className="metric-label">Produtividade</span>
                                    <div className="metric-fill" style={{ width: '87%' }}>
                                        <span className="metric-value">87%</span>
                                    </div>
                                </div>
                                <div className="metric-bar">
                                    <span className="metric-label">Foco</span>
                                    <div className="metric-fill secondary" style={{ width: '72%' }}>
                                        <span className="metric-value">72%</span>
                                    </div>
                                </div>
                                <div className="live-indicator">
                                    <span className="live-dot"></span>
                                    <span>Atualizando em tempo real</span>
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
                        <h3>Adaptabilidade</h3>
                        <p className="pillar-tagline">Flexível como sua empresa precisa</p>
                        <div className="pillar-content">
                            <div className="pillar-feature">
                                <FaSlidersH className="feature-icon" />
                                <div>
                                    <h4>Alertas Personalizados</h4>
                                    <p>Configure alertas específicos para cada equipe ou colaborador. Defina os gatilhos que fazem sentido para o seu negócio.</p>
                                </div>
                            </div>
                            <div className="pillar-feature">
                                <FaCogs className="feature-icon" />
                                <div>
                                    <h4>Pontuação por Aplicativo</h4>
                                    <p>Defina pontuações para cada aplicativo baseado nas demandas dos seus colaboradores. O Pinterest pode ser produtivo para seu Designer mas não para seu Dev.</p>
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
                                    <span className="score-label productive">+100</span>
                                </div>
                                <div className="app-score">
                                    <span className="app-name">YouTube</span>
                                    <div className="score-slider">
                                        <div className="score-fill neutral"></div>
                                    </div>
                                    <span className="score-label neutral">+50</span>
                                </div>
                                <div className="app-score">
                                    <span className="app-name">Pinterest</span>
                                    <div className="score-slider">
                                        <div className="score-fill unproductive"></div>
                                    </div>
                                    <span className="score-label unproductive">-30</span>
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

