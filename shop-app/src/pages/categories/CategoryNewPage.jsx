import CategoryForm from '../../components/CategoryForm/CategoryForm';
import { createCategory } from '../../api/categoryApi';
import { useState } from 'react';
import { useNavigate } from 'react-router';

function CategoryNewPage() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    async function handleCreate(data) {
        setError('');
        try {
            await createCategory(data);
            navigate('/categories');
            return true;
    
        } catch (err) {
            setError(err.message || 'Помилка створення категорії');
            return false;
        }
    }

    return (
        <CategoryForm
            initial={null}
            onSave={handleCreate}
            submitText="Додати категорію"
            error={error}
        />
    );
}

export default CategoryNewPage;