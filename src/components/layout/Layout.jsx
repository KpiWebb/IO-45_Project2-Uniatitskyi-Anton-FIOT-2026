import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({
    children,
    activePage,
    onNavigate,
    title,
}) {
    const { t } = useTranslation();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const menu = menuRef.current;

        if (isMenuOpen && !menu.open) {
            menu.showModal();
        }

        if (!isMenuOpen && menu.open) {
            menu.close();
        }
    }, [isMenuOpen]);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 1024px)');

        function handleResize(event) {
            if (event.matches) {
                setIsMenuOpen(false);
            }
        }

        mediaQuery.addEventListener('change', handleResize);

        return () => {
            mediaQuery.removeEventListener('change', handleResize);
        };
    }, []);

    function handleNavigate(page) {
        onNavigate(page);
        setIsMenuOpen(false);
    }

    return (
        <div className="flex min-h-dvh">
            <div className="hidden shrink-0 lg:flex">
                <Sidebar
                    activePage={activePage}
                    onNavigate={handleNavigate}
                />
            </div>

            <dialog
                ref={menuRef}
                onClose={() => setIsMenuOpen(false)}
                aria-label={t('navigation.workspace')}
                className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-64 max-w-[85vw] border-0 bg-surface p-0 text-ink backdrop:bg-black/30"
            >
                <div className="relative flex min-h-full">
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(false)}
                        aria-label={t('common.closeMenu')}
                        className="absolute right-3 top-6 z-10 rounded-md p-1.5 text-muted hover:bg-canvas hover:text-ink"
                    >
                        <X size={20} />
                    </button>

                    <Sidebar
                        activePage={activePage}
                        onNavigate={handleNavigate}
                    />
                </div>
            </dialog>

            <div className="flex min-w-0 flex-1 flex-col">
                <Header
                    title={title}
                    onOpenMenu={() => setIsMenuOpen(true)}
                    isMenuOpen={isMenuOpen}
                />

                <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
                    <div className="mx-auto max-w-6xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}