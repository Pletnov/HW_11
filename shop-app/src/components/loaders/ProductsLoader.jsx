import { getCategories } from "../../api/categoryApi";
import { getProducts } from "../../api/productApi";

export async function productsLoader({ request }) {
    const url = new URL(request.url)
    const q = (url.searchParams.get('q') ?? '').trim().toLowerCase()
    const category = url.searchParams.get('category') ?? ''

    const [products, categories] = await Promise.all([getProducts(), getCategories()])

    const filtered = products.filter((p) => {
        const categoryId = p.categoryId?._id ?? p.categoryId
        const byText = !q || p.title.toLowerCase().includes(q) || (p.sku ?? '').toLowerCase().includes(q)
        const byCategory = !category || categoryId === category
        return byText && byCategory
    })

    return { products: filtered, categories, q, category }
}