import React from 'react';

const Benefits = () => {
    return (
        <section id="beneficios" class="benefits">
            <div class="container">
                <div class="section-header fade-in-up">
                    <h2>Por que escolher o <span class="text-primary">AIMonitor</span>?</h2>
                    <p>Nossa tecnologia vai além do monitoramento tradicional, oferecendo insights que realmente impulsionam
                        o crescimento.</p>
                </div>

                <div class="benefits-grid">
                    {/* Benefit 1 */}
                    <div class="benefit-card fade-in-up">
                        <div class="benefit-icon">🧠</div>
                        <h3>Análises Avançadas por IA</h3>
                        <p>Algoritmos que entendem o contexto do trabalho, não apenas cliques e teclas.</p>
                    </div>

                    {/* Benefit 2 */}
                    <div class="benefit-card fade-in-up" style={{ transitionDelay: '0.1s' }}>
                        <div class="benefit-icon">🎯</div>
                        <h3>Detecção de Tarefas</h3>
                        <p>Identificação automática do tipo de atividade baseada na função de cada colaborador.</p>
                    </div>

                    {/* Benefit 3 */}
                    <div class="benefit-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        <div class="benefit-icon">⚡</div>
                        <h3>Insights Automáticos</h3>
                        <p>Receba sugestões de melhoria de fluxo de trabalho diretamente no seu dashboard.</p>
                    </div>

                    {/* Benefit 4 */}
                    <div class="benefit-card fade-in-up" style={{ transitionDelay: '0.3s' }}>
                        <div class="benefit-icon">📊</div>
                        <h3>Relatórios em Tempo Real</h3>
                        <p>Acompanhe a produtividade da equipe minuto a minuto com dados precisos.</p>
                    </div>

                    {/* Benefit 5 */}
                    <div class="benefit-card fade-in-up" style={{ transitionDelay: '0.4s' }}>
                        <div class="benefit-icon">🛡️</div>
                        <h3>Monitoramento Ético</h3>
                        <p>Foco em resultados e entregas, respeitando a privacidade individual.</p>
                    </div>

                    {/* Benefit 6 */}
                    <div class="benefit-card fade-in-up" style={{ transitionDelay: '0.5s' }}>
                        <div class="benefit-icon">🚀</div>
                        <h3>Onboarding Acelerado</h3>
                        <p>Identifique gargalos no treinamento e melhore a integração de novos talentos.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Benefits;
