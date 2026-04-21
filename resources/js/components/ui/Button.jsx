export default function Button({ children, variant = 'primary', size = 'md', loading = false, disabled, className = '', ...props }) {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        danger: 'btn-danger',
        ghost: 'btn-ghost',
        outline: 'btn-outline',
    };
    const sizes = { sm: 'btn-sm', md: '', lg: 'btn-lg' };

    return (
        <button
            className={`btn ${variants[variant] || ''} ${sizes[size] || ''} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <i className="fa fa-spinner fa-spin me-1" />}
            {children}
        </button>
    );
}
