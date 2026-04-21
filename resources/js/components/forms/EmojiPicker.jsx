import { useState } from 'react';

const EMOJIS = [
    '🎓','📚','💡','🔬','🖥️','🎯','🏆','📊','🚀','⭐',
    '🌟','💻','📱','🎮','🔧','🔭','📡','🧪','🧬','🎨',
    '🏛️','🌐','📖','✏️','🎤','🎵','🤝','💼','📋','🗂️',
    '🌱','🌍','❤️','🔥','💎','🎉','🏅','🥇','📜','🎓',
    '⚡','🧠','👥','🌈','🔑','💡','🏗️','📝','🎯','🌺',
];

export default function EmojiPicker({ label, value, onChange, error }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="form-group">
            {label && <label className="form-label">{label}</label>}
            <div className="emoji-picker-trigger" onClick={() => setOpen(!open)}>
                <span className="emoji-display">{value || '😊'}</span>
                <span className="emoji-hint">Haz clic para cambiar</span>
            </div>
            {open && (
                <div className="emoji-grid-popup">
                    <div className="emoji-grid">
                        {EMOJIS.map((emoji) => (
                            <button
                                key={emoji}
                                type="button"
                                className={`emoji-btn ${value === emoji ? 'selected' : ''}`}
                                onClick={() => { onChange(emoji); setOpen(false); }}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
