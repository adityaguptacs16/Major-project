import { request } from './api.js';
export const register = (data) => request('POST', '/auth/register', data);
export const login = (email, password) => request('POST', '/auth/login', { email, password });
