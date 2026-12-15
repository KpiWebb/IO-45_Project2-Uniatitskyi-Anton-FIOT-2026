import { CheckCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { navigation, categories } from '../../data/navigation';

export default function Sidebar({ activePage, onNavigate }) {
    const { t } = useTranslation();

    return (
        <aside className="flex w-full min-w-0 flex-col border-r border-line bg-surface lg:w-60">
            <div className="flex items-center gap-3 px-5 py-6">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary-600 text-white">
                    <CheckCheck size={21} />
                </div>

                <span className="text-lg font-semibold tracking-tight">
                    TaskFlow
                </span>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 pb-4">
                <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-wide text-muted">
                    {t('navigation.workspace')}
                </p>

                <div className="space-y-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = activePage === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => onNavigate(item.id)}
                                aria-current={
                                    isActive ? 'page' : undefined
                                }
                                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                                    isActive
                                        ? 'bg-primary-50 font-medium text-primary-600'
                                        : 'text-muted hover:bg-canvas hover:text-ink'
                                }`}
                            >
                                <Icon size={18} strokeWidth={1.8} />

                                {t(`navigation.${item.id}`)}
                            </button>
                        );
                    })}
                </div>

                <p className="mb-2 mt-8 px-3 text-[11px] font-medium uppercase tracking-wide text-muted">
                    {t('navigation.categories')}
                </p>

                <div className="space-y-1">
                    {categories.map((category) => {
                        const isActive =
                            activePage === category.id;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() =>
                                    onNavigate(category.id)
                                }
                                aria-current={
                                    isActive ? 'page' : undefined
                                }
                                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                                    isActive
                                        ? 'bg-primary-50 text-primary-600'
                                        : 'text-muted hover:bg-canvas hover:text-ink'
                                }`}
                            >
                                <span
                                    className="ml-1 size-2.5 rounded-full"
                                    style={{
                                        backgroundColor: category.color,
                                    }}
                                />

                                {t(`categories.${category.id}`)}
                            </button>
                        );
                    })}
                </div>
            </nav>

            <div className="flex items-center gap-3 border-t border-line p-4">
                <div className="flex size-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-600">
                    A
                </div>

                <div>
                    <p className="text-sm font-medium">
                        Anton
                    </p>

                    <p className="text-xs text-muted">
                        {t('navigation.personalWorkspace')}
                    </p>
                </div>
            </div>
        </aside>
    );
}