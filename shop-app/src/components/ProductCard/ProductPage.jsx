import { useLoaderData, Link, useNavigate  } from "react-router";
import { deleteProduct } from "../../api/productApi";

function ProductPage() {
    const { product, category } = useLoaderData();
    const navigator = useNavigate();

    async function handleDelete(product) {
        if (!window.confirm(`Видалити продукт «${product.title}»?`)) {
            return;
        }
        try {
            await deleteProduct(product._id);
            navigator("/products");
        } catch (e) {
            alert(e.message);
        }
    }

    return (
        <div className="container mt-5">
            <div className="box mb-5">
                <div className="level is-mobile">
                    <div className="level-left">
                        <div>
                            <p className="heading">Продукт</p>
                            <h1 className="title is-3 mb-2">
                                {product.title}
                            </h1>
                            <p className="has-text-grey">
                                Артикул: {product.sku || 'Не вказано'}
                            </p>
                            <p className="has-text-grey">
                                Ціна: {`${product.price} ₴` || 'Не вказано'}
                            </p>
                            <p className="has-text-grey">
                                Опис: {product.description || 'Не вказано'}
                            </p>
                            <Link to={`/categories/${category._id}`} className="button is-light">
                                <span>Категорія: {category.name}</span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="buttons mt-4 mb-0">
                    <Link to={`/products/${product._id}/edit`} className="button is-light">
                        <span>Редагувати</span>
                    </Link>
                    <Link to="/products" className="button is-light">
                        До продуктів
                    </Link>
                    <button className="button is-danger is-dark" onClick={() => { handleDelete(product) }}>Видалити</button>
                </div>
            </div>
        </div>
    )
}

export default ProductPage;