import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import AIFeatures from './components/AIFeatures';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.fade-in-up');
        animatedElements.forEach(el => observer.observe(el));

        return () => {
            // Cleanup if necessary, though for a landing page it might not be strictly needed
            // observer.disconnect();
        };
    }, []);

    return (
        <>
            <Navbar />
            <Hero />
            <Benefits />
            <AIFeatures />
            <Pricing />
            <Testimonials />
            <CTA />
            <Footer />
        </>
    );
}

export default App;
