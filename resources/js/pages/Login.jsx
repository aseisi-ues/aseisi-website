import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
    const [form, setForm]       = useState({ username: '', password: '' });
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate  = useNavigate();

    const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.username || !form.password) {
            setError('Completa todos los campos.');
            return;
        }
        setLoading(true);
        try {
            const user = await login(form.username, form.password);
            navigate(user.role === 'admin' ? '/admin' : '/', { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Credenciales incorrectas. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <Link to="/" className="login-back">
                    <i className="fa fa-arrow-left" />
                    Volver al inicio
                </Link>

                <div className="login-header">
                    <span className="brand-icon">⚡</span>
                    <h1>ASEISI</h1>
                    <p>Ingresa con tu cuenta de miembro</p>
                </div>

                {error && (
                    <div className="form-error">
                        <i className="fa fa-exclamation-circle" />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="login-form" noValidate>
                    <div className="form-group">
                        <label className="form-label" htmlFor="username">
                            Usuario o correo
                        </label>
                        <input
                            id="username"
                            type="text"
                            className="form-input"
                            placeholder="usuario o correo@ues.edu.sv"
                            value={form.username}
                            onChange={set('username')}
                            autoComplete="username"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">
                            Contraseña
                        </label>
                        <input
                            id="password"
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={set('password')}
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        style={{ marginTop: '0.5rem' }}
                        disabled={loading}
                    >
                        {loading
                            ? <><i className="fa fa-spinner fa-spin me-1" />Ingresando...</>
                            : <><i className="fa fa-sign-in-alt me-1" />Ingresar</>
                        }
                    </button>
                </form>

                <div className="login-footer">
                    ¿Eres miembro nuevo?{' '}
                    <Link to="/register">Solicita acceso</Link>
                </div>
            </div>
        </div>
    );
}
