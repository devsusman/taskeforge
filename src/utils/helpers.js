import { format, differenceInDays, isPast, isToday, isTomorrow } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return 'N/A';
  const d = date.toDate ? date.toDate() : new Date(date);
  return format(d, 'MMM dd, yyyy');
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  const d = date.toDate ? date.toDate() : new Date(date);
  return format(d, 'MMM dd, yyyy HH:mm');
};

export const getDeadlineStatus = (date) => {
  if (!date) return { label: 'No deadline', color: 'gray' };
  const d = date.toDate ? date.toDate() : new Date(date);
  
  if (isPast(d) && !isToday(d)) return { label: 'Overdue', color: 'red' };
  if (isToday(d)) return { label: 'Due today', color: 'orange' };
  if (isTomorrow(d)) return { label: 'Due tomorrow', color: 'yellow' };
  const daysLeft = differenceInDays(d, new Date());
  if (daysLeft <= 3) return { label: `${daysLeft} days left`, color: 'blue' };
  return { label: `${daysLeft} days left`, color: 'green' };
};

export const getInitials = (name) => {
  if (!name) return '??';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getStatusColor = (status) => {
  const colors = {
    todo: 'bg-gray-100 text-gray-800 border-gray-200',
    inprogress: 'bg-amber-100 text-amber-800 border-amber-200',
    review: 'bg-purple-100 text-purple-800 border-purple-200',
    completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  };
  return colors[status] || colors.todo;
};

export const getPriorityColor = (priority) => {
  const colors = {
    low: 'bg-blue-100 text-blue-800 border-blue-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    urgent: 'bg-red-100 text-red-800 border-red-200',
  };
  return colors[priority] || colors.low;
};

export const statusLabels = {
  todo: 'To Do',
  inprogress: 'In Progress',
  review: 'Review',
  completed: 'Completed',
};

export const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export const projectStatusLabels = {
  planning: 'Planning',
  active: 'Active',
  onhold: 'On Hold',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const projectPriorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};