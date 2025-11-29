import React from 'react';

const Pricing = () => {
    return (
        <section id="planos" class="pricing">
            <div class="container">
                <div class="section-header fade-in-up">
                    <h2>Planos Flexíveis</h2>
                    <p>Escolha a melhor opção para o tamanho da sua equipe.</p>
                </div>

                <div class="pricing-grid">
                    {/* Plan 1 */}
                    <div class="pricing-card fade-in-up">
                        <div class="plan-name">Essencial</div>
                        <div class="plan-price">R$ 29<span>/mês</span></div>
                        <p style={{ color: '#777', marginBottom: '20px' }}>Por usuário</p>
                        <ul class="plan-features">
                            <li>Até 10 funcionários</li>
                            <li>Monitoramento básico</li>
                            <li>Relatórios semanais</li>
                            <li>Onboarding rápido</li>
                        </ul>
                        <a href="#" class="btn btn-outline" style={{ width: '100%' }}>Começar</a>
                    </div>

                    {/* Plan 2 (Featured) */}
                    <div class="pricing-card featured fade-in-up" style={{ transitionDelay: '0.1s' }}>
                        <div
                            style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--color-secondary)', color: '#000', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                            MAIS POPULAR</div>
                        <div class="plan-name" style={{ color: 'var(--color-secondary)' }}>Profissional</div>
                        <div class="plan-price">R$ 49<span>/mês</span></div>
                        <p style={{ color: '#777', marginBottom: '20px' }}>Por usuário</p>
                        <ul class="plan-features">
                            <li>Até 50 funcionários</li>
                            <li>Relatórios diários</li>
                            <li>Dashboard completo</li>
                            <li>Onboarding aprimorado</li>
                            <li>Análise de atividade por função</li>
                        </ul>
                        <a href="#" class="btn btn-primary" style={{ width: '100%' }}>Assinar Agora</a>
                    </div>

                    {/* Plan 3 */}
                    <div class="pricing-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        <div class="plan-name">Evolução IA</div>
                        <div class="plan-price">Sob Consulta</div>
                        <p style={{ color: '#777', marginBottom: '20px' }}>Para grandes empresas</p>
                        <ul class="plan-features">
                            <li>Funcionários ilimitados</li>
                            <li>IA Avançada & Preditiva</li>
                            <li>Detecção de padrões</li>
                            <li>Alertas automáticos</li>
                            <li>Suporte prioritário 24/7</li>
                        </ul>
                        <a href="#" class="btn btn-outline" style={{ width: '100%' }}>Falar com Vendas</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
