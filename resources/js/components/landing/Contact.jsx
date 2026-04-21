import { useEffect, useRef, useState } from 'react';
import api from '../../api/client';

const SUBJECTS = [
    'Consulta general',
    'Información sobre membresía',
    'Propuesta de colaboración',
    'Reporte de problema',
    'Otro',
];

export default function Contact() {
    const ref = useRef(null);
    const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError]     = useState('');

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.name || !form.email || !form.message) {
            setError('Por favor completa los campos requeridos.');
            return;
        }
        setLoading(true);
        try {
            await api.post('/contact', form);
            setSuccess(true);
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Error al enviar el mensaje. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="section section-alt">
            <div className="section-container" ref={ref}>
                <div className="fade-section">
                    <div className="section-header">
                        <span className="section-label">
                            <i className="fa fa-envelope" />
                            Contacto
                        </span>
                        <h2 className="section-title">¿Tienes alguna pregunta?</h2>
                        <p className="section-subtitle">
                            Escríbenos y te responderemos a la brevedad posible.
                        </p>
                    </div>

                    <div className="contact-wrapper">
                        <div className="contact-info">
                            <h3>Ponte en contacto</h3>
                            <p>
                                Estamos aquí para resolver tus dudas sobre membresía, eventos y actividades
                                de la asociación.
                            </p>
                            <div className="contact-details">
                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <i className="fa fa-map-marker-alt" />
                                    </span>
                                    <span>Universidad de El Salvador, Facultad de Ingeniería y Arquitectura</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <i className="fa fa-envelope" />
                                    </span>
                                    <span>aseisi@ues.edu.sv</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <i className="fab fa-facebook" />
                                    </span>
                                    <span>facebook.com/aseisi.ues</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <i className="fab fa-instagram" />
                                    </span>
                                    <span>@aseisi_ues</span>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-card">
                            {success ? (
                                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                                    <h3 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>
                                        ¡Mensaje enviado!
                                    </h3>
                                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                        Gracias por contactarnos. Te responderemos pronto.
                                    </p>
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setSuccess(false)}
                                    >
                                        Enviar otro mensaje
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate>
                                    {error && (
                                        <div className="form-error">
                                            <i className="fa fa-exclamation-circle" />
                                            {error}
                                        </div>
                                    )}

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="c-name">
                                                Nombre <span style={{ color: 'var(--danger)' }}>*</span>
                                            </label>
                                            <input
                                                id="c-name"
                                                type="text"
                                                className="form-input"
                                                placeholder="Tu nombre"
                                                value={form.name}
                                                onChange={set('name')}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="c-email">
                                                Correo <span style={{ color: 'var(--danger)' }}>*</span>
                                            </label>
                                            <input
                                                id="c-email"
                                                type="email"
                                                className="form-input"
                                                placeholder="tu@correo.com"
                                                value={form.email}
                                                onChange={set('email')}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="c-subject">Asunto</label>
                                        <select
                                            id="c-subject"
                                            className="form-input form-select"
                                            value={form.subject}
                                            onChange={set('subject')}
                                        >
                                            <option value="">Selecciona un asunto...</option>
                                            {SUBJECTS.map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="c-message">
                                            Mensaje <span style={{ color: 'var(--danger)' }}>*</span>
                                        </label>
                                        <textarea
                                            id="c-message"
                                            className="form-textarea"
                                            placeholder="Escribe tu mensaje aquí..."
                                            value={form.message}
                                            onChange={set('message')}
                                            rows={5}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-block"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? <><i className="fa fa-spinner fa-spin me-1" />Enviando...</>
                                            : <><i className="fa fa-paper-plane me-1" />Enviar mensaje</>
                                        }
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
