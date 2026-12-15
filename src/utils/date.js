export function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function formatDate(date, locale = 'uk-UA') {
    if (!date) {
        return '';
    }

    return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
    }).format(new Date(`${date}T00:00:00`));
}

export function isOverdue(task) {
    return Boolean(
        task.dueDate &&
        !task.completed &&
        task.dueDate < getToday()
    );
}