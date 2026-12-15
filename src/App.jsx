import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Layout from './components/layout/Layout';
import Modal from './components/ui/Modal';

import TaskStats from './features/tasks/TaskStats';
import TaskList from './features/tasks/TaskList';
import TaskForm from './features/tasks/TaskForm';
import TaskFilters from './features/tasks/TaskFilters';
import DeleteTaskDialog from './features/tasks/DeleteTaskDialog';

import { categories } from './data/navigation';
import { initialTasks } from './data/tasks';

import { getToday } from './utils/date';
import { filterTasks } from './utils/filterTasks';

import useLocalStorage from './hooks/useLocalStorage';
import { isValidTaskList } from './utils/validation';

const DEFAULT_FILTERS = {
    search: '',
    priority: 'all',
    status: 'all',
    sort: 'default',
};

export default function App() {
    const { t, i18n } = useTranslation();

    const [activePage, setActivePage] = useState('all');
    const [tasks, setTasks] = useLocalStorage(
        'taskflow-tasks',
        initialTasks,
        isValidTaskList
    );
    const [filters, setFilters] = useState(DEFAULT_FILTERS);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);

    const activeCategory = categories.find(
        (category) => category.id === activePage
    );

    const pageTitle = activeCategory
        ? t('categories.' + activeCategory.id)
        : t('navigation.' + activePage);

    const visibleTasks = filterTasks(
        tasks,
        activePage,
        filters,
        i18n.resolvedLanguage
    );

    function handleToggleTask(taskId) {
        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function handleFilterChange(name, value) {
        setFilters((previousFilters) => ({
            ...previousFilters,
            [name]: value,
        }));
    }

    function handleResetFilters() {
        setFilters(DEFAULT_FILTERS);
    }

    function handleNavigate(page) {
        setActivePage(page);
        handleResetFilters();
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
        handleNavigate('all');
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
            onNavigate={handleNavigate}
            title={pageTitle}
        >
            {isFormOpen && (
                <Modal
                    title={t(
                        editingTask ? 'tasks.edit' : 'tasks.new'
                    )}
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

            <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {activePage === 'all'
                            ? t('tasks.myTasks')
                            : pageTitle}
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        {t('tasks.subtitle')}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleOpenForm}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 sm:w-auto"
                >
                    <Plus size={17} />
                    {t('tasks.new')}
                </button>
            </div>

            <TaskStats tasks={tasks} />

            <TaskFilters
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
            />

            <TaskList
                tasks={visibleTasks}
                onToggle={handleToggleTask}
                onEdit={handleEditTask}
                onDelete={setDeletingTask}
            />
        </Layout>
    );
}