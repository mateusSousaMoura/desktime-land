import React, { useEffect } from 'react';
import CyberpunkLines from './components/CyberpunkLines';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import Pricing from './components/Pricing';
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
            <CyberpunkLines />
            <Navbar />
            <Hero />
            <Pillars />
            <Pricing />
            <Footer />
        </>
    );
}

export default App;
