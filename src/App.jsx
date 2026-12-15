import { useState } from 'react';

import Layout from './components/layout/Layout';

import TaskStats from './features/tasks/TaskStats';
import TaskList from './features/tasks/TaskList';

import { navigation, categories } from './data/navigation';
import { initialTasks } from './data/tasks';
import { getToday } from './utils/date';

export default function App() {
    const [activePage, setActivePage] = useState('all');
    const [tasks, setTasks] = useState(initialTasks);

    const currentPage = [...navigation, ...categories].find(
        (item) => item.id === activePage
    );

    const pageTitle = currentPage?.label || 'All tasks';

    const visibleTasks = tasks.filter((task) => {
        switch (activePage) {
            case 'all':
            case 'overview':
                return true;

            case 'today':
                return task.dueDate === getToday();

            case 'completed':
                return task.completed;

            default:
                return task.category === activePage;
        }
    });

    function handleToggleTask(taskId) {
        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === taskId
                    ? {
                          ...task,
                          completed: !task.completed,
                      }
                    : task
            )
        );
    }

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

            <TaskStats tasks={tasks} />

            <TaskList
                tasks={visibleTasks}
                onToggle={handleToggleTask}
            />
        </Layout>
    );
}