import { Link } from "react-router";

function HomePage() {
    return (
        <>
            <section className="hero is-danger mb-5">
                <div className="hero-body">
                    <p className="title">Інтернет магазин</p>
                    <Link to="/categories" className="button is-light m-2">
                        Переглянути категорії →
                    </Link>
                    <br />
                    <Link to="/products" className="button is-light m-2">
                        Переглянути продукти →
                    </Link>
                </div>
            </section>
            <div className="columns">
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/categories</code></p>
                        <p>Список категорій</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/products</code></p>
                        <p>Список продуктів</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage;