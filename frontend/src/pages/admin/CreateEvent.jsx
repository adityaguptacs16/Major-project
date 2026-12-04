import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../../components/Loader.jsx';
import { createEvent, getEvent, updateEvent } from '../../services/eventService.js';

const EMPTY = { title: '', category: 'Technical', date: '', venue: '', price: 0, capacity: 100, description: '' };

export default function CreateEvent() {
  const { id } = useParams();
  const nav = useNavigate();
  const [f, setF] = useState(EMPTY);
  const [loading, setLoading] = useState(!!id);
  const [err, setErr] = useState('');
  useEffect(() => {
    if (id) getEvent(id).then((e) => { setF({ ...e, date: e.date.slice(0, 16) }); setLoading(false); });
    else setF(EMPTY);
  }, [id]);
  if (loading) return <Loader />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    const body = { ...f, price: +f.price, capacity: +f.capacity, date: new Date(f.date).toISOString() };
    try { id ? await updateEvent(id, body) : await createEvent(body); nav('/admin/events'); }
    catch (x) { setErr(x.message); }
  };
  return (
    <form className="form" style={{ margin: 0 }} onSubmit={submit}>
      <h1>{id ? 'Edit event' : 'Create event'}</h1>
      {err && <div className="alert" role="alert">{err}</div>}
      <div className="two">
        <div className="field"><label htmlFor="t">Title</label><input id="t" value={f.title} onChange={set('title')} required /></div>
        <div className="field"><label htmlFor="c">Category</label>
          <select id="c" value={f.category} onChange={set('category')}>{['Technical', 'Cultural', 'Workshop', 'Sports'].map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="field"><label htmlFor="d">Date and time</label><input id="d" type="datetime-local" value={f.date} onChange={set('date')} required /></div>
        <div className="field"><label htmlFor="v">Venue</label><input id="v" value={f.venue} onChange={set('venue')} required /></div>
        <div className="field"><label htmlFor="p">Ticket price (₹, 0 for free)</label><input id="p" type="number" min="0" value={f.price} onChange={set('price')} required /></div>
        <div className="field"><label htmlFor="cap">Capacity</label><input id="cap" type="number" min="1" value={f.capacity} onChange={set('capacity')} required /></div>
      </div>
      <div className="field"><label htmlFor="desc">Description</label><textarea id="desc" rows="4" value={f.description} onChange={set('description')} /></div>
      <button className="btn primary">{id ? 'Save changes' : 'Create event'}</button>
    </form>
  );
}
