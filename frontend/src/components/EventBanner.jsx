import { formatDateTime } from '../utils/formatDate.js';

const COLORS = { Technical: ['#1F3A93', '#3D5BD9'], Cultural: ['#9C2A6B', '#E0568F'], Workshop: ['#1E6F5C', '#3DB58F'], Sports: ['#B5541B', '#F0953F'] };
export const catStyle = (c) => { const [a, b] = COLORS[c] || COLORS.Technical; return { background: `linear-gradient(135deg,${a},${b})` }; };

export default function EventBanner({ event, big }) {
  const H = big ? 'h1' : 'h3';
  return (
    <div className={'banner' + (big ? ' big' : '')} style={catStyle(event.category)}>
      <span className="badge">{event.category}</span>
      <H>{event.title}</H>
      <div>{formatDateTime(event.date)}</div>
      <div>{event.venue}</div>
    </div>
  );
}
