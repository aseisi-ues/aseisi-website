export default function ColorPicker({ label, color1, color2, onChange1, onChange2, error }) {
    const gradient = color1 && color2
        ? `linear-gradient(135deg, ${color1}, ${color2})`
        : color1
        ? color1
        : '#D32F2F';

    return (
        <div className="form-group">
            {label && <label className="form-label">{label}</label>}
            <div className="color-picker-row">
                <div className="color-picker-item">
                    <label className="form-label-sm">Color 1</label>
                    <div className="color-input-wrap">
                        <input
                            type="color"
                            value={color1 || '#D32F2F'}
                            onChange={(e) => onChange1(e.target.value)}
                            className="color-input"
                        />
                        <span className="color-hex">{color1 || '#D32F2F'}</span>
                    </div>
                </div>
                <div className="color-picker-item">
                    <label className="form-label-sm">Color 2</label>
                    <div className="color-input-wrap">
                        <input
                            type="color"
                            value={color2 || '#B71C1C'}
                            onChange={(e) => onChange2(e.target.value)}
                            className="color-input"
                        />
                        <span className="color-hex">{color2 || '#B71C1C'}</span>
                    </div>
                </div>
                <div className="color-picker-item">
                    <label className="form-label-sm">Vista previa</label>
                    <div className="color-preview" style={{ background: gradient }} />
                </div>
            </div>
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
