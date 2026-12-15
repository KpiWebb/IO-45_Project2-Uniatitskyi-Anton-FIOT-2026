import { ChevronRight, CalendarDays } from 'lucide-react';

export default function Header({ title }) {
    const currentDate = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date());

    return (
        <header className="flex min-h-16 items-center justify-between gap-4 border-b border-line bg-surface px-6">
            <div className="flex items-center gap-2 text-sm">
                <span className="text-muted">Workspace</span>

                <ChevronRight
                    size={14}
                    className="text-muted"
                />

                <span className="font-medium">
                    {title}
                </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
                <CalendarDays size={15} />

                <span>{currentDate}</span>
            </div>
        </header>
    );
}