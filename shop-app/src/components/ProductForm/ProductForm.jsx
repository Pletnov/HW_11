import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getCategories } from "../../api/categoryApi";

function ProductForm({ initial = null, categories=[], onSave, submitText = "Зберегти", error = '' }) {
    const [title, setTitle] = useState('');
    const [sku, setSku] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [description, setDescription] = useState('');
    const [saving, setSaving] = useState(false);
    const navigator = useNavigate();

    const isEdit = initial !== null;
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initial) {
            setTitle(initial.title);
            setSku(initial.sku || '');
            setPrice(Number(initial.price));
            setCategoryId(initial.categoryId);
            setDescription(initial.description);
        } else {
            setTitle('');
            setSku('');
            setPrice('');
            setCategoryId('');
            setDescription('');
        }
    }, [initial]);

    function validate() {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = "Введіть назву товару";
        }
        if (!categoryId) {
            newErrors.categoryId = "Оберіть категорію";
        }
        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            newErrors.price = "Ціна повинна бути числом не менше 0";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (!validate()) {
            return;
        }
        setSaving(true);
        try {
            const ok = await onSave({
                title: title.trim(),
                sku: sku.trim(),
                price: Number(price),
                categoryId: categoryId,
                description: description
            });

            if (ok && !isEdit) {
                setTitle("");
                setSku("");
                setPrice("");
                setCategoryId("");
                setDescription("");
            }
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            {error && (
                <div className="notification is-danger">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label className="label">Назва</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            value={title}
                            placeholder={isEdit ? (title) : ("Наприклад: Ноутбук")}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    {errors.title && (
                        <p className="help is-danger">{errors.title}</p>
                    )}
                </div>
                <div className="field">
                    <label className="label">Артикул</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            placeholder={isEdit ? (sku) : ("Наприклад: CLO-ON-011")}
                            value={sku}
                            onChange={(e) => setSku(e.target.value)}
                        />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Ціна</label>
                    <div className="control">
                        <input
                            className="input"
                            type="number"
                            min="0"
                            step="any"
                            value={price}
                            placeholder={isEdit ? (price) : ("Наприклад: 10 ₴")}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>
                    {errors.price && (
                        <p className="help is-danger">{errors.price}</p>
                    )}
                </div>
                <div className="field">
                    <label className="label">Категорія</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select
                                className={errors.categoryId ? 'is-danger' : ''}
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                            >
                                <option value="">— оберіть категорію —</option>

                                {categories.map((c) => (
                                    <option key={c._id} value={c._id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {errors.categoryId && (
                        <p className="help is-danger">{errors.categoryId}</p>
                    )}
                </div>
                <div className="field">
                    <label className="label">Опис</label>
                    <div className="control">
                        <textarea
                            className="textarea"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </div>
                <div className="field is-grouped">
                    <div className="control">
                        <button
                            className="button is-link"
                            type="submit"
                            disabled={saving}
                        >
                            {saving ? "Is loading..." : submitText}
                        </button>
                    </div>
                    <div className="control">
                        <button
                            className="button is-link"
                            type="button"
                            onClick={() => { navigator(-1) }}
                        >
                            Відмінити
                        </button>
                    </div>
                </div>
            </form >
        </>
    )

}
export default ProductForm;