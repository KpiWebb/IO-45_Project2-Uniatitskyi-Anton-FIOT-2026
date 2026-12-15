import { Check, CalendarDays } from 'lucide-react';

import { categories } from '../../data/navigation';
import { formatDate } from '../../utils/date';

const priorityStyles = {
    high: 'text-danger',
    medium: 'text-warning',
    low: 'text-success',
};

export default function TaskItem({ task, onToggle }) {
    const category = categories.find(
        (item) => item.id === task.category
    );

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
                    className={`text-sm font-medium ${
                        task.completed
                            ? 'text-muted line-through'
                            : 'text-ink'
                    }`}
                >
                    {task.title}
                </h3>

                {task.description && (
                    <p className="mt-1 text-xs leading-relaxed text-muted">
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
                        <span className="flex items-center gap-1.5 text-xs text-muted">
                            <CalendarDays size={13} />

                            {formatDate(task.dueDate)}
                        </span>
                    )}
                </div>
            </div>

            <span
                className={`mt-1 flex shrink-0 items-center gap-1.5 text-xs capitalize ${
                    priorityStyles[task.priority]
                }`}
            >
                <span className="size-1.5 rounded-full bg-current" />

                {task.priority}
            </span>
        </li>
    );
}