import { useEffect, useRef } from 'react';

const STATUS_LABEL = { upcoming: 'Próximo', open: 'Inscripciones abiertas', soon: 'Muy pronto' };

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('es-SV', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Events({ events = [] }) {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="events" className="section section-alt">
            <div className="section-container" ref={ref}>
                <div className="fade-section">
                    <div className="section-header">
                        <span className="section-label">
                            <i className="fa fa-calendar-alt" />
                            Agenda
                        </span>
                        <h2 className="section-title">Próximos Eventos</h2>
                        <p className="section-subtitle">
                            Talleres, conferencias y actividades que organiza ASEISI para la comunidad estudiantil.
                        </p>
                    </div>

                    {events.length === 0 ? (
                        <div className="events-empty">
                            <i className="fa fa-calendar-times" />
                            <p>No hay eventos publicados por el momento.</p>
                            <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Vuelve pronto para ver las próximas actividades.</p>
                        </div>
                    ) : (
                        <div className="events-grid">
                            {events.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

function EventCard({ event }) {
    return (
        <article className="event-card">
            <div
                className="event-card-visual"
                style={{ background: event.gradient || 'linear-gradient(135deg,#1e40af,#7c3aed)' }}
            >
                {event.image_url
                    ? <img src={event.image_url} alt={event.title} />
                    : null
                }
                <span className="event-emoji">{event.emoji || '📅'}</span>
            </div>

            <div className="event-card-body">
                <div className="event-status-row">
                    <span className={`event-badge ${event.status}`}>
                        <i className="fa fa-circle" style={{ fontSize: '0.45rem' }} />
                        {STATUS_LABEL[event.status] ?? event.status}
                    </span>
                    <span className="event-date">{formatDate(event.event_date)}</span>
                </div>

                <h3 className="event-title">{event.title}</h3>
                <p className="event-desc">{event.description}</p>

                <div className="event-meta">
                    {event.location && (
                        <span className="event-meta-item">
                            <i className="fa fa-map-marker-alt" />
                            {event.location}
                        </span>
                    )}
                    {event.capacity && (
                        <span className="event-meta-item">
                            <i className="fa fa-users" />
                            {event.capacity} cupos
                        </span>
                    )}
                    {event.duration && (
                        <span className="event-meta-item">
                            <i className="fa fa-clock" />
                            {event.duration}
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}
