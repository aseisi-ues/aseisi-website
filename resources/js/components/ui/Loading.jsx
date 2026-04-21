export default function Loading({ size = 'md', text = 'Cargando...', fullPage = false }) {
    const sizes = { sm: 'loading-sm', md: '', lg: 'loading-lg' };
    const content = (
        <div className={`loading ${sizes[size] || ''}`}>
            <div className="loading-spinner" />
            {text && <p className="loading-text">{text}</p>}
        </div>
    );
    if (fullPage) return <div className="loading-fullpage">{content}</div>;
    return content;
}
