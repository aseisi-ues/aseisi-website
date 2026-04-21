import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

const navItems = [
    { to: '/admin', icon: 'fa-tachometer-alt', label: 'Dashboard', exact: true },
    { to: '/admin/counters', icon: 'fa-hashtag', label: 'Contadores' },
    { to: '/admin/events', icon: 'fa-calendar-alt', label: 'Eventos' },
    { to: '/admin/team', icon: 'fa-users', label: 'Equipo' },
    { to: '/admin/news', icon: 'fa-newspaper', label: 'Noticias' },
    { to: '/admin/gallery', icon: 'fa-images', label: 'Galería' },
];

const adminItems = [
    { to: '/admin/users', icon: 'fa-user-shield', label: 'Usuarios' },
    { to: '/admin/committees', icon: 'fa-sitemap', label: 'Comités' },
];

export default function Sidebar({ collapsed, onToggle }) {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useContext(ThemeContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <span className="logo-icon">⚡</span>
                    {!collapsed && <span className="logo-text">ASEISI</span>}
                </div>
                <button className="sidebar-toggle" onClick={onToggle}>
                    <i className={`fa ${collapsed ? 'fa-bars' : 'fa-times'}`} />
                </button>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    {!collapsed && <span className="nav-section-title">General</span>}
                    {navItems.map(({ to, icon, label, exact }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={exact}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <i className={`fa ${icon}`} />
                            {!collapsed && <span>{label}</span>}
                        </NavLink>
                    ))}
                </div>

                {user?.role === 'admin' && (
                    <div className="nav-section">
                        {!collapsed && <span className="nav-section-title">Administración</span>}
                        {adminItems.map(({ to, icon, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            >
                                <i className={`fa ${icon}`} />
                                {!collapsed && <span>{label}</span>}
                            </NavLink>
                        ))}
                    </div>
                )}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item theme-btn" onClick={toggleTheme} title="Cambiar tema">
                    <i className={`fa ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} />
                    {!collapsed && <span>{theme === 'light' ? 'Modo oscuro' : 'Modo claro'}</span>}
                </button>
                <NavLink to="/" className="nav-item" title="Ver sitio">
                    <i className="fa fa-external-link-alt" />
                    {!collapsed && <span>Ver sitio</span>}
                </NavLink>
                <button className="nav-item logout-btn" onClick={handleLogout} title="Cerrar sesión">
                    <i className="fa fa-sign-out-alt" />
                    {!collapsed && <span>Salir</span>}
                </button>
                {!collapsed && user && (
                    <div className="sidebar-user">
                        <div className="user-avatar">{user.name?.[0] || user.username?.[0] || 'U'}</div>
                        <div className="user-info">
                            <span className="user-name">{user.name || user.username}</span>
                            <span className="user-role">{user.role}</span>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
}
