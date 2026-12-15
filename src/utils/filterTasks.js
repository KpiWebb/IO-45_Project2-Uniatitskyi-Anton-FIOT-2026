import { getToday } from './date';

const priorityOrder = {
    high: 0,
    medium: 1,
    low: 2,
};

export function filterTasks(tasks, activePage, filters, locale = 'uk') {
    const today = getToday();
    const search = filters.search.trim().toLowerCase();

    const filteredTasks = tasks.filter((task) => {
        switch (activePage) {
            case 'all':
            case 'overview':
                break;

            case 'today':
                if (task.dueDate !== today) {
                    return false;
                }
                break;

            case 'completed':
                if (!task.completed) {
                    return false;
                }
                break;

            default:
                if (task.category !== activePage) {
                    return false;
                }
        }

        if (
            search &&
            !task.title.toLowerCase().includes(search) &&
            !task.description.toLowerCase().includes(search)
        ) {
            return false;
        }

        if (
            filters.priority !== 'all' &&
            task.priority !== filters.priority
        ) {
            return false;
        }

        if (
            filters.status === 'pending' &&
            task.completed
        ) {
            return false;
        }

        if (
            filters.status === 'completed' &&
            !task.completed
        ) {
            return false;
        }

        return true;
    });

    switch (filters.sort) {
        case 'priority':
            return filteredTasks.sort(
                (a, b) =>
                    priorityOrder[a.priority] -
                    priorityOrder[b.priority]
            );

        case 'date':
            return filteredTasks.sort((a, b) => {
                if (!a.dueDate && !b.dueDate) return 0;
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return a.dueDate.localeCompare(b.dueDate);
            });

        case 'title':
            return filteredTasks.sort((a, b) =>
                a.title.localeCompare(b.title, locale)
            );

        default:
            return filteredTasks;
    }
}