import React from 'react';

const AIFeatures = () => {
    return (
        <section id="como-funciona" class="ai-section">
            <div class="container ai-content">
                <div class="ai-text fade-in-up">
                    <div class="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
                        <h2>O Poder da <span class="text-secondary">Inteligência Artificial</span></h2>
                        <p>Transforme dados brutos em estratégias de negócio.</p>
                    </div>

                    <div class="ai-features-list">
                        <div class="ai-feature-item">
                            <div class="ai-feature-icon">🔍</div>
                            <div>
                                <h4>Classificação de Atividades</h4>
                                <p class="text-muted" style={{ fontSize: '0.9rem' }}>A IA categoriza automaticamente apps e
                                    sites como produtivos ou improdutivos baseando-se no cargo.</p>
                            </div>
                        </div>

                        <div class="ai-feature-item">
                            <div class="ai-feature-icon">⚖️</div>
                            <div>
                                <h4>Comparação de Produtividade</h4>
                                <p class="text-muted" style={{ fontSize: '0.9rem' }}>Benchmarks anônimos para entender como sua
                                    equipe performa em relação ao mercado.</p>
                            </div>
                        </div>

                        <div class="ai-feature-item">
                            <div class="ai-feature-icon">🔔</div>
                            <div>
                                <h4>Alertas Inteligentes</h4>
                                <p class="text-muted" style={{ fontSize: '0.9rem' }}>Notificações proativas sobre riscos de
                                    burnout ou queda brusca de rendimento.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="ai-visual fade-in-up" style={{ transitionDelay: '0.2s' }}>
                    <div class="dashboard-mockup">
                        <div class="mockup-header">
                            <div style={{ fontWeight: 'bold', color: '#fff' }}>Dashboard Executivo</div>
                            <div style={{ color: 'var(--color-secondary)' }}>Online</div>
                        </div>
                        <div class="mockup-graph">
                            <div class="bar" style={{ height: '40%' }}></div>
                            <div class="bar" style={{ height: '70%' }}></div>
                            <div class="bar" style={{ height: '50%' }}></div>
                            <div class="bar" style={{ height: '90%' }}></div>
                            <div class="bar" style={{ height: '60%' }}></div>
                            <div class="bar" style={{ height: '80%' }}></div>
                            <div class="bar" style={{ height: '45%' }}></div>
                        </div>
                        <div class="alert-box">
                            <span>⚠️</span>
                            <span>Padrão de fadiga detectado no time de Design.</span>
                        </div>
                        <div class="alert-box"
                            style={{ marginTop: '10px', borderLeftColor: 'var(--color-secondary)', background: 'rgba(0, 245, 233, 0.1)' }}>
                            <span>💡</span>
                            <span>Sugestão: Otimizar reuniões nas terças-feiras.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIFeatures;
