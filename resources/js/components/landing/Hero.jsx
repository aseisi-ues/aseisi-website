import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

export default function Hero({ counters = [] }) {
    const navigate = useNavigate();
    const countersRef = useRef([]);

    useEffect(() => {
        const animateCounter = (el, target, suffix = '') => {
            let start = 0;
            const duration = 2000;
            const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(ease * target) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const value = parseInt(el.dataset.value, 10);
                    const suffix = el.dataset.suffix || '';
                    animateCounter(el, value, suffix);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        countersRef.current.forEach(el => { if (el) observer.observe(el); });
        return () => observer.disconnect();
    }, [counters]);

    return (
        <section className="hero">
            <div className="hero-bg" />
            <div className="hero-overlay" />
            <div className="hero-content">
                <div className="hero-badge">
                    <i className="fa fa-graduation-cap me-2" />
                    Universidad de El Salvador
                </div>
                <h1 className="hero-title">
                    Asociación de Estudiantes de<br />
                    <span className="hero-highlight">Ingeniería en Sistemas</span>
                </h1>
                <p className="hero-subtitle">
                    Construyendo el futuro tecnológico de El Salvador. Únete a nuestra comunidad de innovadores.
                </p>
                <div className="hero-actions">
                    <button className="btn btn-primary btn-lg" onClick={() => document.getElementById('register-cta')?.scrollIntoView({ behavior: 'smooth' })}>
                        <i className="fa fa-user-plus me-2" />Únete ahora
                    </button>
                    <button className="btn btn-outline btn-lg" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                        <i className="fa fa-info-circle me-2" />Conoce más
                    </button>
                </div>

                {counters.length > 0 && (
                    <div className="hero-counters">
                        {counters.map((c, i) => (
                            <div key={c.id || i} className="counter-item">
                                <span
                                    ref={el => countersRef.current[i] = el}
                                    className="counter-value"
                                    data-value={c.value}
                                    data-suffix={c.suffix || ''}
                                >0</span>
                                <span className="counter-label">{c.label}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
