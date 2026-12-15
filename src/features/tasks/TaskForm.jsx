import { useState } from 'react';

import { categories } from '../../data/navigation';
import { priorities } from '../../data/priorities';

const inputClass =
    'w-full rounded-md border border-line bg-surface px-3 py-2.5 text-sm placeholder:text-muted/70 focus:border-primary-500';

export default function TaskForm({
    initialValues,
    onSubmit,
    onCancel,
}) {
    const [values, setValues] = useState({
        title: initialValues?.title ?? '',
        description: initialValues?.description ?? '',
        category: initialValues?.category ?? 'personal',
        priority: initialValues?.priority ?? 'medium',
        dueDate: initialValues?.dueDate ?? '',
    });

    const [error, setError] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;

        setValues((previousValues) => ({
            ...previousValues,
            [name]: value,
        }));

        if (name === 'title') {
            setError('');
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const title = values.title.trim();

        if (!title) {
            setError('Please enter a task title.');
            return;
        }

        onSubmit({
            ...values,
            title,
            description: values.description.trim(),
            dueDate: values.dueDate || null,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label
                    htmlFor="title"
                    className="mb-2 block text-sm font-medium"
                >
                    Task title
                    <span className="ml-1 text-danger">*</span>
                </label>

                <input
                    id="title"
                    name="title"
                    type="text"
                    value={values.title}
                    onChange={handleChange}
                    placeholder="What needs to be done?"
                    maxLength={100}
                    aria-required="true"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'title-error' : undefined}
                    className={`${inputClass} ${
                        error ? 'border-danger' : ''
                    }`}
                />

                {error && (
                    <p
                        id="title-error"
                        role="alert"
                        className="mt-1.5 text-xs text-danger"
                    >
                        {error}
                    </p>
                )}
            </div>

            <div>
                <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-medium"
                >
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    placeholder="Add some details..."
                    rows={3}
                    maxLength={500}
                    className={`${inputClass} resize-y`}
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="category"
                        className="mb-2 block text-sm font-medium"
                    >
                        Category
                    </label>

                    <select
                        id="category"
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="priority"
                        className="mb-2 block text-sm font-medium"
                    >
                        Priority
                    </label>

                    <select
                        id="priority"
                        name="priority"
                        value={values.priority}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        {priorities.map((priority) => (
                            <option
                                key={priority.id}
                                value={priority.id}
                            >
                                {priority.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label
                    htmlFor="dueDate"
                    className="mb-2 block text-sm font-medium"
                >
                    Due date
                </label>

                <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={values.dueDate}
                    onChange={handleChange}
                    className={inputClass}
                />

                <p className="mt-1.5 text-xs text-muted">
                    Optional. Leave empty if there is no deadline.
                </p>
            </div>

            <div className="flex justify-end gap-3 border-t border-line pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:bg-canvas"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="rounded-md bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
                >
                    {initialValues?.id ? 'Save changes' : 'Create task'}
                </button>
            </div>
        </form>
    );
}