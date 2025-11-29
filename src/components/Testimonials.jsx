import React from 'react';

const Testimonials = () => {
    return (
        <section class="testimonials">
            <div class="container">
                <div class="section-header fade-in-up">
                    <h2>O que dizem nossos clientes</h2>
                </div>

                <div class="testimonials-grid">
                    <div class="testimonial-card fade-in-up">
                        <p class="testimonial-text">"Aumentamos nossa eficiência em 40% no primeiro mês. A
                            IA identificou gargalos que nunca tínhamos percebido."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar" style={{ background: '#444' }}></div> {/* Placeholder */}
                            <div class="author-info">
                                <h4>Roberto Silva</h4>
                                <p>CTO, TechSolutions</p>
                            </div>
                        </div>
                    </div>

                    <div class="testimonial-card fade-in-up" style={{ transitionDelay: '0.1s' }}>
                        <p class="testimonial-text">"O onboarding inteligente reduziu o tempo de adaptação
                            de novos devs de 3 meses para 3 semanas. Incrível."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar" style={{ background: '#555' }}></div> {/* Placeholder */}
                            <div class="author-info">
                                <h4>Ana Costa</h4>
                                <p>HR Manager, InovaCorp</p>
                            </div>
                        </div>
                    </div>

                    <div class="testimonial-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        <p class="testimonial-text">"Finalmente uma ferramenta que foca em produtividade
                            real e não apenas em horas sentadas na cadeira."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar" style={{ background: '#666' }}></div> {/* Placeholder */}
                            <div class="author-info">
                                <h4>Carlos Mendes</h4>
                                <p>CEO, StartUp X</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
