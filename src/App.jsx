import { useState } from 'react';
import { ListTodo } from 'lucide-react';

import Layout from './components/layout/Layout';
import { navigation, categories } from './data/navigation';

export default function App() {
    const [activePage, setActivePage] = useState('all');

    const currentPage = [...navigation, ...categories].find(
        (item) => item.id === activePage
    );

    const pageTitle = currentPage?.label || 'All tasks';

    return (
        <Layout
            activePage={activePage}
            onNavigate={setActivePage}
            title={pageTitle}
        >
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">
                    {activePage === 'all' ? 'My tasks' : pageTitle}
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Organize your work, one task at a time.
                </p>
            </div>

            <section className="flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface p-8 text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-canvas text-muted">
                    <ListTodo size={24} strokeWidth={1.5} />
                </div>

                <h2 className="text-sm font-medium">
                    No tasks yet
                </h2>

                <p className="mt-2 text-sm text-muted">
                    Your tasks will appear here.
                </p>
            </section>
        </Layout>
    );
}