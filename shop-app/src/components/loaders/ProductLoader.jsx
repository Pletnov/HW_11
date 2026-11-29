import { getCategories } from "../../api/categoryApi";
import { getProduct, getProducts } from "../../api/productApi"

export async function ProductLoader({ params }) {
    const [product, categories] = await Promise.all([
        getProduct(params.id),
        getCategories()
    ]);
    const category = categories.find(
        c => c._id === product.categoryId
    );
    return { product, category };
}

export async function ProductsLoader() {
    const [product, categories] = await Promise.all([
        getProduct(params.id),
        getCategories()
    ]);
    return getProducts();
}

export async function ProductEditLoader({ params }) {
    const [product, categories] = await Promise.all([
        getProduct(params.id),
        getCategories()
    ]);

    return { product, categories };
}