import { request } from './api.js';
export const getEvents = () => request('GET', '/events');
export const getEvent = (id) => request('GET', '/events/' + id);
export const createEvent = (data) => request('POST', '/events', data);
export const updateEvent = (id, data) => request('PUT', '/events/' + id, data);
export const deleteEvent = (id) => request('DELETE', '/events/' + id);
