import { request } from './api.js';
// Demo gateway: succeeds instantly. Replace with Razorpay/Stripe checkout, then call your backend to confirm and issue the ticket.
export const payForEvent = (eventId, method) => request('POST', '/payments', { eventId, method });
export const getPayments = () => request('GET', '/payments');
