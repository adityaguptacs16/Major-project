import { Link } from 'react-router-dom';
export default function Button({ variant = 'primary', to, ...props }) {
  const cls = `btn ${variant}`;
  return to ? <Link className={cls} to={to} {...props} /> : <button className={cls} {...props} />;
}
