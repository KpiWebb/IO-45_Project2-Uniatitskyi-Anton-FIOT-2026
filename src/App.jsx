import { useState } from 'react';
import { Plus } from 'lucide-react';

import Layout from './components/layout/Layout';
import Modal from './components/ui/Modal';

import TaskStats from './features/tasks/TaskStats';
import TaskList from './features/tasks/TaskList';
import TaskForm from './features/tasks/TaskForm';
import DeleteTaskDialog from './features/tasks/DeleteTaskDialog';

import { navigation, categories } from './data/navigation';
import { initialTasks } from './data/tasks';
import { getToday } from './utils/date';

export default function App() {
    const [activePage, setActivePage] = useState('all');
    const [tasks, setTasks] = useState(initialTasks);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);

    const currentPage = [...navigation, ...categories].find(
        (item) => item.id === activePage
    );

    const pageTitle = currentPage?.label || 'All tasks';

    const activeCategory = categories.find(
        (category) => category.id === activePage
    );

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
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function handleOpenForm() {
        setEditingTask(null);
        setIsFormOpen(true);
    }

    function handleCloseForm() {
        setIsFormOpen(false);
        setEditingTask(null);
    }

    function handleCreateTask(values) {
        const newTask = {
            ...values,
            id: crypto.randomUUID(),
            completed: false,
        };

        setTasks((previousTasks) => [
            newTask,
            ...previousTasks,
        ]);

        handleCloseForm();
        setActivePage('all');
    }

    function handleEditTask(task) {
        setEditingTask(task);
        setIsFormOpen(true);
    }

    function handleUpdateTask(values) {
        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === editingTask.id
                    ? { ...task, ...values }
                    : task
            )
        );

        handleCloseForm();
    }

    function handleDeleteTask(taskId) {
        setTasks((previousTasks) =>
            previousTasks.filter(
                (task) => task.id !== taskId
            )
        );

        setDeletingTask(null);
    }

    return (
        <Layout
            activePage={activePage}
            onNavigate={setActivePage}
            title={pageTitle}
        >
            {isFormOpen && (
                <Modal
                    title={editingTask ? 'Edit task' : 'New task'}
                    onClose={handleCloseForm}
                >
                    <TaskForm
                        key={editingTask?.id ?? 'new'}
                        initialValues={
                            editingTask ?? {
                                category: activeCategory?.id,
                                dueDate:
                                    activePage === 'today'
                                        ? getToday()
                                        : '',
                            }
                        }
                        onSubmit={
                            editingTask
                                ? handleUpdateTask
                                : handleCreateTask
                        }
                        onCancel={handleCloseForm}
                    />
                </Modal>
            )}

            {deletingTask && (
                <DeleteTaskDialog
                    task={deletingTask}
                    onConfirm={handleDeleteTask}
                    onCancel={() => setDeletingTask(null)}
                />
            )}

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {activePage === 'all'
                            ? 'My tasks'
                            : pageTitle}
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        Organize your work, one task at a time.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleOpenForm}
                    className="flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
                >
                    <Plus size={17} />
                    New task
                </button>
            </div>

            <TaskStats tasks={tasks} />

            <TaskList
                tasks={visibleTasks}
                onToggle={handleToggleTask}
                onEdit={handleEditTask}
                onDelete={setDeletingTask}
            />
        </Layout>
    );
}