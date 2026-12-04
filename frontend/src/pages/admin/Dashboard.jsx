import { useEffect, useState } from 'react';
import Loader from '../../components/Loader.jsx';
import { getEvents } from '../../services/eventService.js';
import { getPayments } from '../../services/paymentService.js';
import { getAttendees } from '../../services/ticketService.js';

export default function Dashboard() {
  const [d, setD] = useState(null);
  useEffect(() => {
    Promise.all([getEvents(), getPayments(), getAttendees()]).then(([events, payments, att]) => setD({ events, payments, att }));
  }, []);
  if (!d) return <Loader />;
  const revenue = d.payments.reduce((s, p) => s + p.amount, 0);
  const checked = d.att.filter((t) => t.status === 'used').length;
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        <div className="stat"><b>{d.events.length}</b>Events</div>
        <div className="stat"><b>{d.att.length}</b>Tickets sold</div>
        <div className="stat"><b>{checked}</b>Checked in</div>
        <div className="stat"><b>₹{revenue}</b>Revenue</div>
      </div>
      <div className="scroll"><table>
        <thead><tr><th>Event</th><th>Sold / capacity</th><th>Revenue</th></tr></thead>
        <tbody>{d.events.map((e) => (
          <tr key={e.id}><td>{e.title}</td><td>{e.sold} / {e.capacity}</td>
            <td>₹{d.payments.filter((p) => p.eventId === e.id).reduce((s, p) => s + p.amount, 0)}</td></tr>
        ))}</tbody>
      </table></div>
    </>
  );
}
