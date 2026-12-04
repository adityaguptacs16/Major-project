import { useEffect, useState } from 'react';
import Loader from '../../components/Loader.jsx';
import { getAttendees } from '../../services/ticketService.js';
import { formatDateTime } from '../../utils/formatDate.js';

export default function Attendees() {
  const [att, setAtt] = useState(null);
  const [ev, setEv] = useState('All');
  useEffect(() => { getAttendees().then(setAtt); }, []);
  if (!att) return <Loader />;
  const titles = [...new Set(att.map((t) => t.event?.title))];
  const list = att.filter((t) => ev === 'All' || t.event?.title === ev);
  const csv = () => {
    const rows = [['Name', 'Roll', 'Event', 'Status', 'Checked in at'], ...list.map((t) => [t.user?.name, t.user?.roll, t.event?.title, t.status, t.usedAt || ''])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'attendees.csv'; a.click();
  };
  return (
    <>
      <h1>Attendees</h1>
      <div className="row" style={{ marginBottom: 16 }}>
        <select style={{ maxWidth: 260 }} aria-label="Filter by event" value={ev} onChange={(e) => setEv(e.target.value)}>
          <option>All</option>{titles.map((t) => <option key={t}>{t}</option>)}
        </select>
        <button className="btn ghost" onClick={csv} disabled={!list.length}>Download CSV</button>
      </div>
      {list.length ? (
        <div className="scroll"><table>
          <thead><tr><th>Name</th><th>Roll no.</th><th>Event</th><th>Status</th><th>Checked in</th></tr></thead>
          <tbody>{list.map((t) => (
            <tr key={t.id}><td>{t.user?.name}</td><td>{t.user?.roll}</td><td>{t.event?.title}</td>
              <td><span className={'badge ' + (t.status === 'used' ? 'ok' : '')}>{t.status === 'used' ? 'Checked in' : 'Booked'}</span></td>
              <td>{t.usedAt ? formatDateTime(t.usedAt) : '-'}</td></tr>
          ))}</tbody>
        </table></div>
      ) : <p className="muted">No bookings yet.</p>}
    </>
  );
}
