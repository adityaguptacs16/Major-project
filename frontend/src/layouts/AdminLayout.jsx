
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function AdminLayout() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin">
      <aside className="side">

        <strong style={{ marginBottom: 8 }}>
          Apex Events Admin Panel
        </strong>

        <NavLink to="/admin" end>
          Dashboard
        </NavLink>

        <NavLink to="/admin/events" end>
          Manage Events
        </NavLink>

        <NavLink to="/admin/events/new">
          Create Event
        </NavLink>

        <NavLink to="/">
          Back to Site
        </NavLink>

      </aside>

      <main className="wrap" style={{ width: '100%' }}>
        <Outlet />
      </main>
    </div>
  );
}
