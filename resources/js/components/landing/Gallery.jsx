import { useEffect, useRef } from 'react';

export default function Gallery({ items = [] }) {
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
        <section id="gallery" className="gallery-section">
            <div className="section-container" ref={ref}>
                <div className="fade-section">
                    <div className="section-header">
                        <span className="section-label">
                            <i className="fa fa-images" />
                            Galería
                        </span>
                        <h2 className="section-title">Momentos ASEISI</h2>
                        <p className="section-subtitle">
                            Recuerdos de nuestras actividades, eventos y la comunidad estudiantil.
                        </p>
                    </div>

                    {items.length === 0 ? (
                        <div className="gallery-empty">
                            <i className="fa fa-camera" />
                            <p>La galería estará disponible próximamente.</p>
                        </div>
                    ) : (
                        <div className="gallery-grid">
                            {items.map(item => (
                                <GalleryItem key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

function GalleryItem({ item }) {
    return (
        <div className="gallery-item">
            <div
                className="gallery-item-inner"
                style={{ background: item.gradient || 'linear-gradient(135deg,#1e3a8a,#5b21b6)' }}
            >
                {item.image_url
                    ? <img src={item.image_url} alt={item.caption} loading="lazy" />
                    : null
                }
                {!item.image_url && (
                    <span className="gallery-emoji">{item.emoji || '📷'}</span>
                )}
            </div>
            {item.caption && (
                <div className="gallery-caption-overlay">{item.caption}</div>
            )}
        </div>
    );
}
