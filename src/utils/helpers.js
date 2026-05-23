import { format, formatDistanceToNow } from 'date-fns';

/**
 * Format currency (INR)
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(amount);

/**
 * Format date
 * @param {string|Date} date
 * @param {string} pattern
 * @returns {string}
 */
export const formatDate = (date, pattern = 'dd MMM yyyy') => format(new Date(date), pattern);

/**
 * Format relative time
 * @param {string|Date} date
 * @returns {string}
 */
export const timeAgo = (date) => formatDistanceToNow(new Date(date), { addSuffix: true });

/**
 * Truncate text
 * @param {string} text
 * @param {number} length
 * @returns {string}
 */
export const truncate = (text, length = 50) => (text?.length > length ? `${text.substring(0, length)}...` : text);

/**
 * Status badge color mapping
 */
export const statusColors = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  processing: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
  paid: 'bg-green-500/20 text-green-400 border-green-500/30',
  overdue: 'bg-red-500/20 text-red-400 border-red-500/30',
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  approved: 'bg-green-500/20 text-green-400 border-green-500/30',
  suspended: 'bg-red-500/20 text-red-400 border-red-500/30',
};

/**
 * Get status badge class
 * @param {string} status
 * @returns {string}
 */
export const getStatusClass = (status) => statusColors[status?.toLowerCase()] || statusColors.inactive;

/**
 * Generate avatar initials
 * @param {string} name
 * @returns {string}
 */
export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
};

/**
 * Debounce function
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
