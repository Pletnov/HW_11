import { useRouteError, useNavigate } from "react-router";

function ErrorPage() {
    const error = useRouteError();
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1 className="title is-danger">
                Сталася помилка!
            </h1>
            <p>
                {error.statusText || error.message || "Невідома помилка"}
            </p>
            <button
                className="button"
                onClick={() => navigate(-1)}
            >
                ← Назад
            </button>
            <button
                className="button is-primary"
                onClick={() => navigate("/")}
            >
                На головну
            </button>
        </div>
    );
}

export default ErrorPage;