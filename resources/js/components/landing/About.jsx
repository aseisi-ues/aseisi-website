import { useEffect, useRef } from 'react';

export default function About() {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.15 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="about" className="section" ref={ref}>
            <div className="section-container fade-section">
                <div className="section-header">
                    <h2 className="section-title">¿Quiénes somos?</h2>
                    <p className="section-subtitle">
                        ASEISI es la voz estudiantil de Ingeniería en Sistemas Informáticos de la UES
                    </p>
                </div>
                <div className="about-grid">
                    <div className="about-text">
                        <p>
                            Somos la Asociación de Estudiantes de Ingeniería en Sistemas Informáticos de la
                            Universidad de El Salvador. Nuestra misión es representar y apoyar a los
                            estudiantes en su desarrollo académico y profesional.
                        </p>
                        <p>
                            Organizamos eventos, talleres, y actividades que complementan la formación
                            académica y preparan a los estudiantes para los desafíos del mundo laboral.
                        </p>
                        <div className="about-values">
                            {[
                                { icon: 'fa-users', title: 'Comunidad', desc: 'Construimos lazos entre estudiantes' },
                                { icon: 'fa-lightbulb', title: 'Innovación', desc: 'Fomentamos el pensamiento creativo' },
                                { icon: 'fa-graduation-cap', title: 'Excelencia', desc: 'Impulsamos el éxito académico' },
                            ].map(v => (
                                <div key={v.title} className="value-item">
                                    <i className={`fa ${v.icon}`} />
                                    <div>
                                        <strong>{v.title}</strong>
                                        <p>{v.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="about-image">
                        <div className="about-graphic">
                            <span className="about-emoji">🎓</span>
                            <div className="about-graphic-bg" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
