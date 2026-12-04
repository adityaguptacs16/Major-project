import { request } from './api.js';
export const getMyTickets = () => request('GET', '/tickets/mine');
export const getTicket = (id) => request('GET', '/tickets/' + id);
export const verifyTicket = (code) => request('POST', '/tickets/verify', { code });
export const getAttendees = () => request('GET', '/attendees');
// Opens WhatsApp with the ticket link. Auto-sending needs the WhatsApp Business API on your backend.
export const whatsappLink = (ticket, phone) =>
  `https://wa.me/91${phone}?text=` +
  encodeURIComponent(`Your ticket for ${ticket.event?.title}: ${location.origin}/tickets/${ticket.id}`);
