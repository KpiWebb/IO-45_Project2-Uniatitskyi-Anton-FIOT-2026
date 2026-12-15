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
        <div className="mb-6 grid grid-cols-3 gap-2 sm:mb-8 sm:gap-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="min-w-0 rounded-lg border border-line bg-surface p-3 sm:p-5"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-muted sm:text-sm">
                                {stat.label}
                            </span>

                            <Icon
                                size={19}
                                strokeWidth={1.8}
                                className={'hidden sm:block ' + stat.color}
                            />
                        </div>

                        <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                            {stat.value}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}