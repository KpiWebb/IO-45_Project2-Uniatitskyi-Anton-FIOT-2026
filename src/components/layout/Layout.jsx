import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({
    children,
    activePage,
    onNavigate,
    title,
}) {
    return (
        <div className="flex min-h-screen">
            <Sidebar
                activePage={activePage}
                onNavigate={onNavigate}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header title={title} />

                <main className="flex-1 px-6 py-8">
                    <div className="mx-auto max-w-6xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}