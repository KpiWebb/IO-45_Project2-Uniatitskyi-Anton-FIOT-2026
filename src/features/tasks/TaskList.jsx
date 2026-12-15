import { ListTodo } from 'lucide-react';

import TaskItem from './TaskItem';
import { useTranslation } from 'react-i18next';

export default function TaskList({
    tasks,
    onToggle,
    onEdit,
    onDelete,
}) {
    const { t } = useTranslation();
    return (
        <section className="overflow-hidden rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <h2 className="text-sm font-semibold">
                    {t('tasks.list')}
                </h2>

                <span className="text-xs text-muted">
                    {t('tasks.count', { count: tasks.length })}
                </span>
            </div>

            {tasks.length === 0 ? (
                <div className="flex min-h-60 flex-col items-center justify-center p-8 text-center">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-canvas text-muted">
                        <ListTodo size={24} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-sm font-medium">
                        {t('tasks.empty')}
                    </h3>

                    <p className="mt-2 text-xs text-muted">
                        {t('tasks.emptyDescription')}
                    </p>
                </div>
            ) : (
                <ul className="divide-y divide-line">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={onToggle}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}