import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { const u = await login(f.email.trim(), f.password); nav(u.role === 'admin' ? '/admin' : loc.state?.from || '/events', { replace: true }); }
    catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <form className="form" onSubmit={submit} style={{ maxWidth: 420 }}>
      <h1>Log in</h1>
      {err && <div className="alert" role="alert">{err}</div>}
      <div className="field"><label htmlFor="email">University email</label><input id="email" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
      <div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
      <button className="btn primary" style={{ width: '100%' }} disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      <p className="center muted">New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
