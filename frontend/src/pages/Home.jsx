import { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import EventCard from '../components/EventCard.jsx';
import Loader from '../components/Loader.jsx';
import { getEvents } from '../services/eventService.js';

const STEPS = [
  ['Pick an event', 'Browse fests, workshops and talks on campus.'],
  ['Pay online', 'Secure payment. Free events skip the cost.'],
  ['Get your QR', 'One unique ticket per student, sent to WhatsApp.'],
  ['Scan at the gate', 'Staff scan once. A used ticket is rejected.'],
];

export default function Home() {
  const [events, setEvents] = useState(null);
  useEffect(() => { getEvents().then(setEvents); }, []);
  return (
    <>
      <section className="hero">
        <h1>Campus events, one QR ticket</h1>
        <p>Register with your university details, book a seat and walk in without queues or paper tickets.</p>
        <div className="row"><Button to="/events">Browse events</Button><Button to="/register" variant="ghost">Create account</Button></div>
      </section>
      <div className="steps">
        {STEPS.map(([t, d]) => <div className="step" key={t}><h3>{t}</h3><p className="muted" style={{ margin: 0 }}>{d}</p></div>)}
      </div>
      <h2>Upcoming events</h2>
      {!events ? <Loader /> : <div className="grid">{events.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}</div>}
    </>
  );
}
