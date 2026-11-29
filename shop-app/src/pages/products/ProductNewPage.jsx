import ProductForm from '../../components/ProductForm/ProductForm'
import {createProduct} from '../../api/productApi'
import { useState } from 'react';
import { useNavigate, useLoaderData } from 'react-router';

function ProductNewPage() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const categories = useLoaderData();

    async function handleCreate(data) {
        setError('');
        try {
            await createProduct(data);
            navigate('/products');
            return true;
    
        } catch (err) {
            setError(err.message || 'Помилка створення продукта');
            return false;
        }
    }

    return (
        <ProductForm
            initial={null}
            onSave={handleCreate}
            categories={categories}
            submitText="Додати продукт"
            error={error}
        />
    );
}

export default ProductNewPage;