import { useEffect, useRef } from 'react';

export default function Team({ members = [] }) {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    if (members.length === 0) return null;

    return (
        <section id="team" className="section">
            <div className="section-container" ref={ref}>
                <div className="fade-section">
                    <div className="section-header">
                        <span className="section-label">
                            <i className="fa fa-users" />
                            Directiva
                        </span>
                        <h2 className="section-title">Nuestro Equipo</h2>
                        <p className="section-subtitle">
                            Conoce a los estudiantes que representan y trabajan por la comunidad de Ingeniería en Sistemas.
                        </p>
                    </div>

                    <div className="team-grid">
                        {members.map(member => (
                            <MemberCard key={member.id} member={member} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function MemberCard({ member }) {
    return (
        <div className="team-card">
            <div className="team-avatar">
                {member.image_url
                    ? <img src={member.image_url} alt={member.full_name} />
                    : <span>{member.avatar_emoji || '👤'}</span>
                }
            </div>
            <h3 className="team-name">{member.full_name}</h3>
            <p className="team-role">{member.role_title}</p>
            {member.description && (
                <p className="team-desc">{member.description}</p>
            )}
            <div className="team-social">
                {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <i className="fab fa-linkedin-in" />
                    </a>
                )}
                {member.github && (
                    <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <i className="fab fa-github" />
                    </a>
                )}
                {member.instagram && (
                    <a href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <i className="fab fa-instagram" />
                    </a>
                )}
            </div>
        </div>
    );
}
