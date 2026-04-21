import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

export default function PublicLayout({ children }) {
    const [menuOpen, setMenuOpen]   = useState(false);
    const [scrolled, setScrolled]   = useState(false);
    const { theme, toggleTheme }    = useContext(ThemeContext);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <nav className={`public-nav${scrolled ? ' scrolled' : ''}`}>
                <div className="nav-container">
                    <Link to="/" className="nav-brand">
                        <span className="brand-icon">⚡</span>
                        <span>ASEISI</span>
                    </Link>
                    <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                        <a href="/#about" onClick={() => setMenuOpen(false)}>Nosotros</a>
                        <a href="/#events" onClick={() => setMenuOpen(false)}>Eventos</a>
                        <a href="/#team" onClick={() => setMenuOpen(false)}>Equipo</a>
                        <a href="/#news" onClick={() => setMenuOpen(false)}>Noticias</a>
                        <a href="/#gallery" onClick={() => setMenuOpen(false)}>Galería</a>
                        <a href="/#contact" onClick={() => setMenuOpen(false)}>Contacto</a>
                        <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>
                            <i className="fa fa-sign-in-alt me-1" />Entrar
                        </button>
                        <button className="theme-toggle-btn" onClick={toggleTheme} title="Tema">
                            <i className={`fa ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} />
                        </button>
                    </div>
                    <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                        <i className={`fa ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
                    </button>
                </div>
            </nav>
            <main>{children}</main>
            <footer className="public-footer">
                <div className="footer-container">
                    <div className="footer-brand">
                        <span className="brand-icon">⚡</span>
                        <strong>ASEISI</strong>
                        <p>Asociación de Estudiantes de Ingeniería en Sistemas Informáticos</p>
                        <p>Universidad de El Salvador</p>
                    </div>
                    <div className="footer-links">
                        <h4>Navegación</h4>
                        <a href="/#about">Nosotros</a>
                        <a href="/#events">Eventos</a>
                        <a href="/#team">Equipo</a>
                        <a href="/#news">Noticias</a>
                    </div>
                    <div className="footer-contact">
                        <h4>Contacto</h4>
                        <p><i className="fa fa-map-marker-alt me-2" />Universidad de El Salvador</p>
                        <p><i className="fa fa-envelope me-2" />aseisi@ues.edu.sv</p>
                        <div className="footer-social">
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook" /></a>
                            <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                            <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} ASEISI — Universidad de El Salvador. Todos los derechos reservados.</p>
                </div>
            </footer>
        </>
    );
}
