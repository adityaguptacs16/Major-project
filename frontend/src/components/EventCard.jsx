import { Link } from 'react-router-dom';
import EventBanner from './EventBanner.jsx';
import { formatPrice } from '../utils/formatDate.js';

export default function EventCard({ event }) {
  const left = event.capacity - event.sold;
  return (
    <Link className="card" to={'/events/' + event.id}>
      <EventBanner event={event} />
      <div className="body row" style={{ justifyContent: 'space-between' }}>
        <strong>{formatPrice(event.price)}</strong>
        <span className={'badge' + (left <= 0 ? ' bad' : '')}>{left <= 0 ? 'Sold out' : left + ' seats left'}</span>
      </div>
    </Link>
  );
}
