import { ListTodo } from 'lucide-react';

import TaskItem from './TaskItem';

export default function TaskList({
    tasks,
    onToggle,
    onEdit,
    onDelete,
}) {
    return (
        <section className="overflow-hidden rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <h2 className="text-sm font-semibold">
                    Tasks
                </h2>

                <span className="text-xs text-muted">
                    {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                </span>
            </div>

            {tasks.length === 0 ? (
                <div className="flex min-h-60 flex-col items-center justify-center p-8 text-center">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-canvas text-muted">
                        <ListTodo size={24} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-sm font-medium">
                        No tasks found
                    </h3>

                    <p className="mt-2 text-xs text-muted">
                        There are no tasks in this section.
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