import { Search, X, RotateCcw } from 'lucide-react';

import { priorities } from '../../data/priorities';

const selectClass =
    'min-w-0 w-full rounded-md border border-line bg-surface px-3 py-2.5 text-xs text-ink md:w-auto';

export default function TaskFilters({
    filters,
    onChange,
    onReset,
}) {
    const hasFilters =
        filters.search !== '' ||
        filters.priority !== 'all' ||
        filters.status !== 'all' ||
        filters.sort !== 'default';

    return (
        <div className="mb-4 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:items-center md:gap-3">
            <div className="relative col-span-2 min-w-0 md:min-w-48 md:flex-1">
                <Search
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                    type="search"
                    value={filters.search}
                    onChange={(event) =>
                        onChange('search', event.target.value)
                    }
                    placeholder="Search tasks..."
                    aria-label="Search tasks"
                    className="w-full rounded-md border border-line bg-surface py-2.5 pl-10 pr-9 text-sm placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
                />

                {filters.search && (
                    <button
                        type="button"
                        onClick={() => onChange('search', '')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                    >
                        <X size={15} />
                    </button>
                )}
            </div>

            <select
                value={filters.priority}
                onChange={(event) =>
                    onChange('priority', event.target.value)
                }
                aria-label="Filter by priority"
                className={selectClass}
            >
                <option value="all">All priorities</option>

                {priorities.map((priority) => (
                    <option
                        key={priority.id}
                        value={priority.id}
                    >
                        {priority.label}
                    </option>
                ))}
            </select>

            <select
                value={filters.status}
                onChange={(event) =>
                    onChange('status', event.target.value)
                }
                aria-label="Filter by status"
                className={selectClass}
            >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
            </select>

            <select
                value={filters.sort}
                onChange={(event) =>
                    onChange('sort', event.target.value)
                }
                aria-label="Sort tasks"
                className={selectClass}
            >
                <option value="default">Default order</option>
                <option value="date">Due date</option>
                <option value="priority">Priority</option>
                <option value="title">Name</option>
            </select>

            {hasFilters && (
                <button
                    type="button"
                    onClick={onReset}
                    title="Reset filters"
                    aria-label="Reset filters"
                    className="flex items-center justify-center rounded-md border border-line bg-surface p-2.5 text-muted hover:text-ink"
                >
                    <RotateCcw size={16} />
                </button>
            )}
        </div>
    );
}