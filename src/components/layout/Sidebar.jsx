import { CheckCheck } from 'lucide-react';
import { navigation, categories } from '../../data/navigation';

export default function Sidebar({ activePage, onNavigate }) {
    return (
        <aside className="flex w-60 shrink-0 flex-col border-r border-line bg-surface">
            <div className="flex items-center gap-3 px-6 py-6">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary-600 text-white">
                    <CheckCheck size={21} />
                </div>

                <span className="text-lg font-semibold tracking-tight">
                    TaskFlow
                </span>
            </div>

            <nav className="flex-1 px-3">
                <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Workspace
                </p>

                <div className="space-y-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = activePage === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                aria-current={isActive ? 'page' : undefined}
                                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                                    isActive
                                        ? 'bg-primary-50 font-medium text-primary-600'
                                        : 'text-muted hover:bg-canvas hover:text-ink'
                                }`}
                            >
                                <Icon size={18} strokeWidth={1.8} />
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                <p className="mb-3 mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Categories
                </p>

                <div className="space-y-1">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => onNavigate(category.id)}
                            aria-current={
                                activePage === category.id
                                    ? 'page'
                                    : undefined
                            }
                            className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm ${
                                activePage === category.id
                                    ? 'bg-primary-50 text-primary-600'
                                    : 'text-muted hover:bg-canvas hover:text-ink'
                            }`}
                        >
                            <span
                                className="size-2.5 rounded-full"
                                style={{
                                    backgroundColor: category.color,
                                }}
                            />

                            {category.label}
                        </button>
                    ))}
                </div>
            </nav>

            <div className="flex items-center gap-3 border-t border-line p-4">
                <div className="flex size-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-600">
                    A
                </div>

                <div>
                    <p className="text-sm font-medium">Anton</p>
                    <p className="text-xs text-muted">
                        Personal workspace
                    </p>
                </div>
            </div>
        </aside>
    );
}