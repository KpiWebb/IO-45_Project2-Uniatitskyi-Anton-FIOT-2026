import {
    LayoutDashboard,
    ListTodo,
    CalendarDays,
    CircleCheck,
} from 'lucide-react';

export const navigation = [
    {
        id: 'overview',
        label: 'Overview',
        icon: LayoutDashboard,
    },
    {
        id: 'all',
        label: 'All tasks',
        icon: ListTodo,
    },
    {
        id: 'today',
        label: 'Today',
        icon: CalendarDays,
    },
    {
        id: 'completed',
        label: 'Completed',
        icon: CircleCheck,
    },
];

export const categories = [
    {
        id: 'university',
        label: 'University',
        color: '#6855b6',
    },
    {
        id: 'development',
        label: 'Development',
        color: '#477eaa',
    },
    {
        id: 'personal',
        label: 'Personal',
        color: '#68927c',
    },
];