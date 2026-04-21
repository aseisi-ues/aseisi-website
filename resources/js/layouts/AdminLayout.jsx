import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/ui/Loading';

export default function AdminLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);
    const { user, loading } = useAuth();

    if (loading) return <Loading fullPage text="Verificando sesión..." />;
    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className={`admin-layout ${collapsed ? 'sidebar-collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
            <div className="admin-main">
                <header className="admin-topbar">
                    <button className="topbar-menu-btn" onClick={() => setCollapsed(!collapsed)}>
                        <i className="fa fa-bars" />
                    </button>
                    <div className="topbar-breadcrumb" />
                    <div className="topbar-user">
                        <span className="user-badge">
                            {user?.name || user?.username}
                            <span className="role-tag">{user?.role}</span>
                        </span>
                    </div>
                </header>
                <div className="admin-content">
                    {children}
                </div>
            </div>
        </div>
    );
}
