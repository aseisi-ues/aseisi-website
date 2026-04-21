export default function Select({ label, name, error, required, options = [], placeholder, className = '', ...props }) {
    return (
        <div className={`form-group ${className}`}>
            {label && (
                <label className="form-label" htmlFor={name}>
                    {label}{required && <span className="required">*</span>}
                </label>
            )}
            <select id={name} name={name} className={`form-select ${error ? 'input-error' : ''}`} {...props}>
                {placeholder && <option value="">{placeholder}</option>}
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
