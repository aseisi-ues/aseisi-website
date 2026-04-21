import { useState, useRef } from 'react';

export default function ImageUpload({ label, value, onChange, error, accept = 'image/*' }) {
    const [preview, setPreview] = useState(value || null);
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef(null);

    const handleFile = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setPreview(e.target.result);
            onChange(file, e.target.result);
        };
        reader.readAsDataURL(file);
    };

    const handleChange = (e) => handleFile(e.target.files[0]);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
    };

    const handleRemove = () => {
        setPreview(null);
        onChange(null, null);
        if (inputRef.current) inputRef.current.value = '';
    };

    return (
        <div className="form-group">
            {label && <label className="form-label">{label}</label>}
            <div
                className={`image-upload-area ${dragging ? 'dragging' : ''} ${preview ? 'has-image' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => !preview && inputRef.current?.click()}
            >
                {preview ? (
                    <div className="image-preview">
                        <img src={preview} alt="Preview" />
                        <div className="image-overlay">
                            <button type="button" className="image-change-btn" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}>
                                <i className="fa fa-pencil" /> Cambiar
                            </button>
                            <button type="button" className="image-remove-btn" onClick={(e) => { e.stopPropagation(); handleRemove(); }}>
                                <i className="fa fa-trash" /> Quitar
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="upload-placeholder">
                        <i className="fa fa-cloud-upload-alt" />
                        <p>Arrastra una imagen aquí o <span>haz clic para seleccionar</span></p>
                        <p className="upload-hint">JPG, PNG, GIF, WebP</p>
                    </div>
                )}
            </div>
            <input ref={inputRef} type="file" accept={accept} onChange={handleChange} style={{ display: 'none' }} />
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
