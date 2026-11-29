import { useState, useEffect } from "react";
import { useNavigate } from "react-router";


function CategoryForm({ initial = null, onSave, submitText = "Зберегти", error = '' }) {
    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [saving, setSaving] = useState(false);
    const navigator = useNavigate();

    const isEdit = initial !== null;

    useEffect(() => {
        if (initial) {
            setName(initial.name);
            setSlug(initial.slug || '');
        } else {
            setName('');
            setSlug('');
        }
    }, [initial]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === '') {
            return;
        }

        setSaving(true);
        try {
            const ok = await onSave({
                name: name.trim(),
                slug: slug.trim()
            });

            if (ok && !isEdit) {
                setName("");
                setSlug("");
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
                    <label className="label">Ім'я</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            placeholder={isEdit ? (name) : ("Наприклад: Ноутбуки")}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Slug</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            placeholder={isEdit ? (slug) : ("Наприклад: CLO-ON-011")}
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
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
export default CategoryForm;