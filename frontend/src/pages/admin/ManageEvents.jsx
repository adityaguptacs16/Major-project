import { useEffect, useState } from 'react';
import Button from '../../components/Button.jsx';
import Loader from '../../components/Loader.jsx';
import Modal from '../../components/Modal.jsx';
import { deleteEvent, getEvents } from '../../services/eventService.js';
import { formatDateTime, formatPrice } from '../../utils/formatDate.js';

export default function ManageEvents() {
  const [list, setList] = useState(null);
  const [del, setDel] = useState(null);
  const load = () => getEvents().then(setList);
  useEffect(() => { load(); }, []);
  if (!list) return <Loader />;
  const confirm = async () => { await deleteEvent(del.id); setDel(null); load(); };
  return (
    <>
      <div className="row" style={{ justifyContent: 'space-between' }}><h1>Manage events</h1><Button to="/admin/events/new">Create event</Button></div>
      <div className="scroll"><table>
        <thead><tr><th>Title</th><th>Date</th><th>Price</th><th>Sold</th><th></th></tr></thead>
        <tbody>{list.map((e) => (
          <tr key={e.id}><td>{e.title}</td><td>{formatDateTime(e.date)}</td><td>{formatPrice(e.price)}</td><td>{e.sold}/{e.capacity}</td>
            <td className="row"><Button to={'/admin/events/' + e.id + '/edit'} variant="ghost">Edit</Button><button className="btn danger" onClick={() => setDel(e)}>Delete</button></td></tr>
        ))}</tbody>
      </table></div>
      {del && (
        <Modal title="Delete this event?" onClose={() => setDel(null)}>
          <p>{del.title} will be removed. Tickets already sold are not refunded automatically.</p>
          <div className="row"><button className="btn danger" onClick={confirm}>Delete event</button><button className="btn ghost" onClick={() => setDel(null)}>Cancel</button></div>
        </Modal>
      )}
    </>
  );
}
