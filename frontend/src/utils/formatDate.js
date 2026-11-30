export const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { dateStyle: 'medium' });
export const formatDateTime = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const formatPrice = (n) => (n > 0 ? '₹' + Number(n).toLocaleString('en-IN') : 'Free');
