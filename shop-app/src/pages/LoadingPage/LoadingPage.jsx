export function LoadingPage() {
    return (
        <div className="container">
            <progress className="progress is-primary" max="100" />
            <p>Завантаження...</p>
        </div>
    );
}