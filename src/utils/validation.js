import { categories } from '../data/navigation';
import { priorities } from '../data/priorities';

export function isValidTask(task) {
    return (
        task !== null &&
        typeof task === 'object' &&
        typeof task.id === 'string' &&
        typeof task.title === 'string' &&
        task.title.trim().length > 0 &&
        typeof task.description === 'string' &&
        typeof task.completed === 'boolean' &&
        categories.some(
            (category) => category.id === task.category
        ) &&
        priorities.some(
            (priority) => priority.id === task.priority
        ) &&
        (
            task.dueDate === null ||
            (
                typeof task.dueDate === 'string' &&
                /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) &&
                !Number.isNaN(
                    Date.parse(task.dueDate)
                )
            )
        )
    );
}

export function isValidTaskList(tasks) {
    return (
        Array.isArray(tasks) &&
        tasks.every(isValidTask) &&
        new Set(tasks.map((task) => task.id)).size === tasks.length
    );
}