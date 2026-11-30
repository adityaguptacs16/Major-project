// Demo mode (no VITE_API_URL): everything runs in localStorage so the full flow works without a backend.
const BASE = 'http://localhost:5000';
const L = (k) => JSON.parse(localStorage.getItem('db_' + k) || 'null');
const S = (k, v) => localStorage.setItem('db_' + k, JSON.stringify(v));
const day = (n) => new Date(Date.now() + n * 864e5).toISOString();

function seed() {
  if (L('events')) return;
  S('users', [{ id: 'u0', role: 'admin', name: 'Admin', email: 'admin@gla.ac.in', password: 'admin123', phone: '9999999999' }]);
  S('events', [
    { id: 'e1', title: 'Technova Hackathon', category: 'Technical', date: day(5), venue: 'Main Auditorium', price: 0, capacity: 200, sold: 0, description: '24-hour coding contest open to all branches.' },
    { id: 'e2', title: 'Rang Mahotsav', category: 'Cultural', date: day(12), venue: 'Open Air Theatre', price: 299, capacity: 500, sold: 0, description: 'Annual cultural night with music, dance and food stalls.' },
    { id: 'e3', title: 'Resume and Interview Workshop', category: 'Workshop', date: day(8), venue: 'Seminar Hall 2', price: 49, capacity: 120, sold: 0, description: 'Hands-on session with placement mentors.' },
  ]);
  S('tickets', []); S('payments', []);
}

function mock(m, path, b) {
  seed();
  const users = L('users'), events = L('events'), tickets = L('tickets'), payments = L('payments');
  const [, r, id] = path.split('/');
  const me = users.find((u) => u.id === localStorage.getItem('token'));
  const pub = (u) => u && { ...u, password: undefined };
  const en = (t) => ({ ...t, event: events.find((e) => e.id === t.eventId), user: pub(users.find((u) => u.id === t.userId)) });
  const no = (s) => { throw new Error(s); };
  const adm = () => me?.role === 'admin' || no('Admin access required');

  if (r === 'auth' && id === 'register') {
    if (users.some((u) => u.email === b.email || u.roll === b.roll)) no('Email or roll number already registered');
    const u = { ...b, id: 'u' + Date.now(), role: 'student' }; delete u.confirm;
    S('users', [...users, u]); return { user: pub(u), token: u.id };
  }
  if (r === 'auth' && id === 'login') {
    const u = users.find((x) => x.email === b.email && x.password === b.password) || no('Wrong email or password');
    return { user: pub(u), token: u.id };
  }
  if (r === 'events') {
    if (m === 'GET') return id ? events.find((e) => e.id === id) || no('Event not found') : events;
    adm();
    if (m === 'POST') { const e = { ...b, id: 'e' + Date.now(), sold: 0 }; S('events', [...events, e]); return e; }
    if (m === 'PUT') { S('events', events.map((e) => (e.id === id ? { ...e, ...b } : e))); return { ok: true }; }
    if (m === 'DELETE') { S('events', events.filter((e) => e.id !== id)); return { ok: true }; }
  }
  me || no('Please log in');
  if (r === 'payments') {
    if (m === 'GET') { adm(); return payments.map((p) => ({ ...p, user: pub(users.find((u) => u.id === p.userId)), event: events.find((e) => e.id === p.eventId) })); }
    const ev = events.find((e) => e.id === b.eventId) || no('Event not found');
    if (tickets.some((t) => t.eventId === ev.id && t.userId === me.id)) no('You already have a ticket for this event');
    if (ev.sold >= ev.capacity) no('Sold out');
    const now = new Date().toISOString();
    const payment = { id: 'p' + Date.now(), userId: me.id, eventId: ev.id, amount: ev.price, method: b.method, status: 'success', txnId: 'TXN' + Math.random().toString(36).slice(2, 10).toUpperCase(), createdAt: now };
    const ticket = { id: 't' + Date.now(), code: crypto.randomUUID(), eventId: ev.id, userId: me.id, paymentId: payment.id, status: 'valid', usedAt: null, createdAt: now };
    S('payments', [...payments, payment]); S('tickets', [...tickets, ticket]);
    S('events', events.map((e) => (e.id === ev.id ? { ...e, sold: e.sold + 1 } : e)));
    return { payment, ticket };
  }
  if (r === 'tickets') {
    if (m === 'POST' && id === 'verify') {
      adm();
      const t = tickets.find((x) => x.code === b.code);
      if (!t) return { valid: false, reason: 'Ticket not found' };
      if (t.status === 'used') return { valid: false, reason: 'Ticket already used', ticket: en(t) };
      const u = { ...t, status: 'used', usedAt: new Date().toISOString() };
      S('tickets', tickets.map((x) => (x.id === t.id ? u : x)));
      return { valid: true, ticket: en(u) };
    }
    if (id === 'mine') return tickets.filter((t) => t.userId === me.id).map(en);
    const t = tickets.find((x) => x.id === id) || no('Ticket not found');
    if (t.userId !== me.id && me.role !== 'admin') no('Not your ticket');
    return en(t);
  }
  if (r === 'attendees') { adm(); return tickets.map(en); }
  no('Not found');
}


export async function request(method, path, body) {

  // Keep events and other features in mock mode
  if (!path.startsWith('/auth/')) {
    await new Promise((r) => setTimeout(r, 250));
    return mock(method, path, body);
  }

  // Connect authentication to real backend
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + 
        (localStorage.getItem('token') || '')
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

