
import { Routes, Route, Navigate } from 'react-router-dom';

import StudentLayout from './layouts/StudentLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';

import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

import Dashboard from './pages/admin/Dashboard.jsx';
import CreateEvent from './pages/admin/CreateEvent.jsx';
import ManageEvents from './pages/admin/ManageEvents.jsx';

export default function App() {
  return (
    <Routes>

      {/* Student Routes */}
      <Route element={<StudentLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="events" element={<ManageEvents />} />
        <Route path="events/new" element={<CreateEvent />} />
        <Route path="events/:id/edit" element={<CreateEvent />} />
      </Route>

      {/* Default Route */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}
