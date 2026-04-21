export default function Textarea({ label, name, error, required, rows = 3, className = '', ...props }) {
    return (
        <div className={`form-group ${className}`}>
            {label && (
                <label className="form-label" htmlFor={name}>
                    {label}{required && <span className="required">*</span>}
                </label>
            )}
            <textarea
                id={name}
                name={name}
                rows={rows}
                className={`form-textarea ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
