import { useLoaderData, useSearchParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";

function ProductsPage() {
    const { products = [], categories = [], q = '', category = '' } = useLoaderData();
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState(q);
    const navigator = useNavigate();

    useEffect(() => {
        setSearch(q);
    }, [q]);
    function handleSearch(event) {
        event.preventDefault();

        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            if (search.trim()) {
                params.set('q', search.trim());
            } else {
                params.delete('q');
            }

            return params;
        });
    }
    function handleCategoryChange(value) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);

            if (value) {
                params.set('category', value);
            } else {
                params.delete('category');
            }

            return params;
        });
    }

    return (
        <div className="container">
            <Link className="button is-link" to={`/products/new`}>
                Створити продукт
            </Link>
            <h1 className="title">
                Товари
            </h1>
            <div className="columns">
                <div className="column is-6">
                    <form onSubmit={handleSearch}>
                        <div className="field has-addons">

                            <div className="control is-expanded">
                                <input
                                    className="input"
                                    type="text"
                                    placeholder="Назва або артикул..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                />
                            </div>
                            <div className="control">
                                <button className="button is-link" type="submit">
                                    Знайти
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="column is-6">
                    <div className="select is-fullwidth">
                        <select value={category} onChange={e => handleCategoryChange(e.target.value)}>
                            <option value="">
                                Усі категорії
                            </option>
                            {categories.map(item => (
                                <option
                                    key={item._id}
                                    value={item._id}
                                >
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

            </div>
            <p className="mb-4">
                Знайдено товарів: <strong>{products.length}</strong>
            </p>
            {products.length === 0 ? (
                <div className="notification is-warning">
                    Нічого не знайдено
                </div>

            ) : (
                <div className="columns is-multiline">
                    {products.map(product => {
                        const productCategoryId = product.categoryId?._id ?? product.categoryId;
                        const productCategory = categories.find(item => String(item._id) === String(productCategoryId));
                        return (
                            <div className="column is-4" key={product._id}>
                                <div className="card">
                                    <div className="card-content">
                                        <p className="title is-5">
                                            {product.title}
                                        </p>
                                        <p className="mb-2">
                                            Артикул: {product.sku}
                                        </p>
                                        <Link className="button is-link" to={`/products/${product._id}`}>
                                            Детальніше
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                </div>

            )}
            <button
                className="button is-link"
                type="button"
                onClick={() => { navigator(-1) }}
            >
                Назад
            </button>
        </div>
    );
}

export default ProductsPage;
