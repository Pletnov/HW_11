import CategoryForm from '../../components/CategoryForm/CategoryForm';
import { updateCategory } from '../../api/categoryApi';
import { useLoaderData, useNavigate, useParams } from 'react-router';

function CategoryEdit() {
    const navigate = useNavigate();
    const { id } = useParams();
    const categories = useLoaderData();

    async function handleUdpate(data) {
        const ok = await updateCategory(id, data);
        if (ok) {
            navigate(`/categories/${id}`);
        }
        return ok;
    }

    return (
        <CategoryForm
            initial={categories.find(c => c._id === id)}
            onSave={handleUdpate}
            submitText="Оновити категорію"
        />
    );
}

export default CategoryEdit;