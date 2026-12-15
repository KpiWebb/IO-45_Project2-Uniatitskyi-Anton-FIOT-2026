import {
    ListTodo,
    Clock3,
    CircleCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function TaskStats({ tasks }) {
    const { t } = useTranslation();
    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    const stats = [
        {
            label: t('stats.total'),
            value: tasks.length,
            icon: ListTodo,
            color: 'text-primary-600',
        },
        {
            label: t('stats.pending'),
            value: tasks.length - completed,
            icon: Clock3,
            color: 'text-warning',
        },
        {
            label: t('stats.completed'),
            value: completed,
            icon: CircleCheck,
            color: 'text-success',
        },
    ];

    return (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="rounded-lg border border-line bg-surface p-5"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-sm text-muted">
                                {stat.label}
                            </span>

                            <Icon
                                size={19}
                                strokeWidth={1.8}
                                className={stat.color}
                            />
                        </div>

                        <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums">
                            {stat.value}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}