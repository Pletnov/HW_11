import { Link } from "react-router";

function NotFoundPage() {
    return (
        <>
            <section className="hero is-danger">
                <div className="hero-body">
                    <div className="container has-text-centered">
                        <div className="box">
                            <p className="title is-1 has-text-danger">
                                404
                            </p>
                            <p className="subtitle has-text-light">
                                Сторінка не знайдена
                            </p>
                            <p className="mb-4">
                                На жаль, такої сторінки не існує.
                            </p>
                            <Link to="/" className="button is-danger">
                                На головну →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default NotFoundPage;