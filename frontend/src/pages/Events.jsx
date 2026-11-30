import { useEffect, useState } from 'react';
import EventCard from '../components/EventCard.jsx';
import Loader from '../components/Loader.jsx';
import { getEvents } from '../services/eventService.js';

export default function Events() {
  const [events, setEvents] = useState(null);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  useEffect(() => { getEvents().then(setEvents); }, []);
  if (!events) return <Loader />;
  const cats = ['All', ...new Set(events.map((e) => e.category))];
  const list = events.filter((e) => (cat === 'All' || e.category === cat) && e.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1>Events</h1>
      <div className="row" style={{ marginBottom: 18 }}>
        <input style={{ maxWidth: 280 }} placeholder="Search events" aria-label="Search events" value={q} onChange={(e) => setQ(e.target.value)} />
        {cats.map((c) => <button key={c} className={'btn ' + (c === cat ? 'primary' : 'ghost')} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {list.length ? <div className="grid">{list.map((e) => <EventCard key={e.id} event={e} />)}</div> : <p className="muted">No events match your search.</p>}
    </>
  );
}
