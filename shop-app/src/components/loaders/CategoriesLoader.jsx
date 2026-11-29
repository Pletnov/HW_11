import { getCategories } from "../../api/categoryApi";

async function categoriesLoader() {
    return getCategories();
}

export default categoriesLoader;

