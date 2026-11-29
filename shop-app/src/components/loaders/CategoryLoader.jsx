import { getCategory } from "../../api/categoryApi";
import { getProducts } from "../../api/productApi"

export async function CategoryLoader({ params }) {
    const [category, products] = await Promise.all([
        getCategory(params.id),
        getProducts(),
    ]);
    if (!category) {
        throw new Error('Категорію не знайдено');
    }
    const categoryProducts = products.filter(
        (p) => (p.categoryId?._id ?? p.categoryId) === category._id
    );
    return {
        category,
        products: categoryProducts
    };
}