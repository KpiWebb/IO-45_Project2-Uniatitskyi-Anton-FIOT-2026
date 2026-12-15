import {
    Check,
    CalendarDays,
    Pencil,
    Trash2,
} from 'lucide-react';

import { categories } from '../../data/navigation';
import { formatDate, isOverdue } from '../../utils/date';

const priorityStyles = {
    high: 'text-danger',
    medium: 'text-warning',
    low: 'text-success',
};

export default function TaskItem({
    task,
    onToggle,
    onEdit,
    onDelete,
}) {
    const category = categories.find(
        (item) => item.id === task.category
    );
    const overdue = isOverdue(task);

    return (
        <li className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-canvas/60">
            <button
                type="button"
                onClick={() => onToggle(task.id)}
                role="checkbox"
                aria-checked={task.completed}
                aria-label={`Complete ${task.title}`}
                className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    task.completed
                        ? 'border-primary-600 bg-primary-600 text-white'
                        : 'border-line hover:border-primary-500'
                }`}
            >
                {task.completed && (
                    <Check size={14} strokeWidth={2.5} />
                )}
            </button>

            <div className="min-w-0 flex-1">
                <h3
                    className={`break-words text-sm font-medium ${
                        task.completed
                            ? 'text-muted line-through'
                            : 'text-ink'
                    }`}
                >
                    {task.title}
                </h3>

                {task.description && (
                    <p className="mt-1 break-words text-xs leading-relaxed text-muted">
                        {task.description}
                    </p>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                    {category && (
                        <span className="flex items-center gap-1.5 text-xs text-muted">
                            <span
                                className="size-2 rounded-full"
                                style={{
                                    backgroundColor: category.color,
                                }}
                            />

                            {category.label}
                        </span>
                    )}

                    {task.dueDate && (
                        <span
                            className={`flex items-center gap-1.5 text-xs ${
                                overdue ? 'text-danger' : 'text-muted'
                            }`}
                        >
                            <CalendarDays size={13} />

                            {formatDate(task.dueDate)}

                            {overdue && (
                                <span className="font-medium">
                                    · Overdue
                                </span>
                            )}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
                <span
                    className={`flex items-center gap-1.5 text-xs capitalize ${
                        priorityStyles[task.priority]
                    }`}
                >
                    <span className="size-1.5 rounded-full bg-current" />
                    {task.priority}
                </span>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => onEdit(task)}
                        title="Edit task"
                        aria-label={`Edit ${task.title}`}
                        className="rounded-md p-1.5 text-muted transition-colors hover:bg-primary-50 hover:text-primary-600"
                    >
                        <Pencil size={15} strokeWidth={1.8} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(task)}
                        title="Delete task"
                        aria-label={`Delete ${task.title}`}
                        className="rounded-md p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-danger"
                    >
                        <Trash2 size={15} strokeWidth={1.8} />
                    </button>
                </div>
            </div>
        </li>
    );
}