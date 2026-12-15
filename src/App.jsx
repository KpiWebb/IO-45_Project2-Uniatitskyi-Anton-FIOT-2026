import { CheckCheck } from 'lucide-react';

export default function App() {
    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <div className="w-full max-w-sm">
                <div className="mb-6 flex size-12 items-center justify-center rounded-lg bg-primary-600 text-white">
                    <CheckCheck size={26} strokeWidth={2} />
                </div>

                <h1 className="text-3xl font-semibold tracking-tight">
                    TaskFlow
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                    A simple workspace for managing your tasks,
                    priorities and daily activities.
                </p>

                <div className="mt-8 border-t border-line pt-4">
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-success" />

                        <span className="text-xs text-muted">
                            Workspace initialized
                        </span>
                    </div>
                </div>
            </div>
        </main>
    );
}