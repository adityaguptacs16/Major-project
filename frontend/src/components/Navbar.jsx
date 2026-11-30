import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const nav = useNavigate();
  return (
    <header className="nav">
      <nav className="wrap" aria-label="Main">
    <Link
  to="/"
  className="brand"
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginRight: 'auto'
  }}
>
  <img
    src="/logo.png"
    alt="GLA Logo"
    style={{
      height: '40px',
      width: 'auto',
      display: 'block'
    }}
  />
 <span style={{ fontWeight: 'bold' }}>
  Apex Events
</span>
</Link>
        <NavLink to="/events">Events</NavLink>
        {user && <NavLink to="/my-tickets">My tickets</NavLink>}
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        {user ? (
          <>
            <span className="muted">{user.name.split(' ')[0]}</span>
            <button className="btn ghost" onClick={() => { logout(); nav('/'); }}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link className="btn primary" to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
