import { Link, useLoaderData, useRevalidator } from "react-router";
import Loader from "../../components/Loader/Loader";
import { deleteCategory } from "../../api/categoryApi"

function CategoriesPage() {

    const categories = useLoaderData();
    const revalidator = useRevalidator();

    async function handleDelete(category) {
        if (!window.confirm(`Видалити категорію «${category.name}»?`)) {
            return;
        }
        try {
            await deleteCategory(category._id);
            revalidator.revalidate()
        } catch (e) {
            alert(e.message);
        }
    }

    return (
        <>
            {revalidator.state === 'loading' ? (
                <Loader />
            ) : (
                <>
                    <Link to="/categories/new" className="button is-light m-1">
                        Додати категорію
                    </Link>
                    {categories && categories.length > 0 ? (<div className="columns is-multiline">
                        {categories.map(category => (
                            <div className="column is-one-third" key={category._id}>
                                <div className="card">
                                    <div className="card-content">
                                        <div className="media-content">
                                            <p className="title is-4">
                                                {category.name}
                                            </p>
                                        </div>
                                        <div className="content">
                                            {category.slug}
                                        </div>
                                        <Link to={`/categories/${category._id}`} className="button is-light m-1">
                                            Відкрити категорію
                                        </Link>
                                        <Link to={`/categories/${category._id}/edit`} className="button is-light m-1">
                                            Редагувати категорію
                                        </Link>
                                        <button className="button is-danger is-dark" onClick={() => { handleDelete(category) }}>Видалити</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>) : (
                        <section className="hero is-danger is-size-1">
                            <div className="hero-body">
                                <div className="container has-text-centered">
                                    <p className="mb-4">
                                        Категорій ще не існує
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}
                </>
            )}

        </>
    )
}

export default CategoriesPage;