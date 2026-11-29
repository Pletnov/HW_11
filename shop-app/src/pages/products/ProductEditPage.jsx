import ProductForm from '../../components/ProductForm/ProductForm'
import { updateProduct} from '../../api/productApi'
import { useLoaderData, useNavigate, useParams } from 'react-router';

function ProductNewPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const {product, categories} = useLoaderData();

    async function handleUpdate(data) {
        const ok = await updateProduct(id, data);
        if (ok) {
            navigate('/products');
        }
        return ok;
    }

    return (
        <ProductForm
            initial={product}
            onSave={handleUpdate}
            categories={categories}
            submitText="Оновити продукт"
        />
    );
}

export default ProductNewPage;