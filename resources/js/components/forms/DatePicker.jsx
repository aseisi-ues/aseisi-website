export default function DatePicker({ label, name, error, required, className = '', ...props }) {
    return (
        <div className={`form-group ${className}`}>
            {label && (
                <label className="form-label" htmlFor={name}>
                    {label}{required && <span className="required">*</span>}
                </label>
            )}
            <input
                id={name}
                name={name}
                type="date"
                className={`form-input ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
