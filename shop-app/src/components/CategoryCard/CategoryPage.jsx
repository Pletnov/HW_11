import { useParams, useLoaderData, Link } from "react-router";

function CategoryPage() {
    const { id } = useParams();
    const { category, products } = useLoaderData();

    return (
        <div className="container mt-5">
            <div className="box mb-5">
                <div className="level is-mobile">
                    <div className="level-left">
                        <div>
                            <p className="heading">Категорія</p>
                            <h1 className="title is-3 mb-2">
                                {category.name}
                            </h1>
                            <p className="has-text-grey">
                                Slug: {category.slug || 'Не вказано'}
                            </p>
                        </div>
                    </div>
                    <div className="level-right">
                        <span className="tag is-info is-medium">
                            {products.length} товарів
                        </span>
                    </div>
                </div>
                <div className="buttons mt-4 mb-0">
                    <Link to={`/categories/${category._id}/edit`} className="button is-light">
                        <span>Редагувати</span>
                    </Link>
                    <Link to="/categories" className="button is-light">
                        До категорій
                    </Link>
                    <Link to={`/products/new?category=${category._id}`} className="button is-light">
                        Додати товар у цю категорію
                    </Link>
                </div>
            </div>
            <h2 className="title is-4 mb-4">
                Товари категорії
            </h2>
            {products && products.length > 0 ? (
                <div className="columns is-multiline">
                    {products.map(product => (
                        <div className="column is-4-desktop is-6-tablet" key={product._id}>
                            <div className="card product-card">
                                <div className="card-content">
                                    <div className="level is-mobile">
                                        <div className="level-left">
                                            <span className="tag is-light">
                                                SKU: {product.sku}
                                            </span>
                                        </div>
                                        <div className="level-right">
                                            <span className="icon has-text-link">
                                                <i className="fas fa-box"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="title is-5 mt-3">
                                        {product.title}
                                    </h3>
                                    <p className="has-text-grey mb-4">
                                        {product.description || 'Опис відсутній'}
                                    </p>
                                    <div className="is-flex is-justify-content-space-between is-align-items-center">
                                        <div>
                                            <p className="heading mb-1">
                                                ЦІНА
                                            </p>
                                            <p className="title is-4 has-text-link mb-0">
                                                {product.price} ₴
                                            </p>
                                        </div>
                                    </div>
                                    <Link to={`/products/${product._id}`} className="button is-light">
                                        До продукту
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="box has-text-centered py-6">
                    <span className="icon is-large has-text-grey-light mb-4">
                        <i className="fas fa-box-open fa-3x"></i>
                    </span>
                    <h3 className="title is-4">
                        Товарів поки немає
                    </h3>
                    <p className="has-text-grey">
                        У цій категорії ще не додано жодного товару.
                    </p>
                    <Link to="/products" className="button is-link is-light mt-4">
                        Перейти до товарів
                    </Link>
                </div>
            )}
        </div>
    );
}
export default CategoryPage;