import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { rules, validate } from '../utils/validation.js';

const COURSES = ['B.Tech – Computer Science', 'B.Tech – Information Technology', 'B.Tech – Electronics & Communication', 'B.Tech – Mechanical', 'B.Tech – Civil', 'BCA', 'MCA', 'MBA', 'B.Sc', 'B.Com', 'Other'];
const FIELDS = [
  ['name', 'Full name', 'text'], ['roll', 'University roll number', 'text'],
  ['email', 'University email', 'email'], ['phone', 'Phone number', 'tel'],
  ['course', 'Course / Branch', COURSES], ['year', 'Year of study', ['1st year', '2nd year', '3rd year', '4th year']],
  ['sec', 'Section', ['A', 'B', 'C', 'D', 'E', 'F']], ['password', 'Password', 'password'], ['confirm', 'Confirm password', 'password'],
];

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [d, setD] = useState({});
  const [errs, setErrs] = useState({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k, v) => { const nd = { ...d, [k]: v }; setD(nd); if (errs[k]) setErrs({ ...errs, [k]: rules[k](v, nd) }); };
  const submit = async (e) => {
    e.preventDefault();
    const er = validate(d); setErrs(er);
    if (Object.keys(er).length) return;
    setBusy(true); setMsg('');
    try { await register({ ...d, name: d.name.trim(), email: d.email.trim(), roll: d.roll.trim() }); nav('/events', { replace: true }); }
    catch (x) { setMsg(x.message); setBusy(false); }
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <h1>Create your student account</h1>
      <p className="muted">Your roll number is checked against university records. Each student gets one ticket per event.</p>
      {msg && <div className="alert" role="alert">{msg}</div>}
      <div className="two">
        {FIELDS.map(([k, label, t]) => (
          <div className="field" key={k}>
            <label htmlFor={k}>{label}</label>
            {Array.isArray(t) ? (
              <select id={k} value={d[k] || ''} onChange={(e) => set(k, e.target.value)}>
                <option value="">Select</option>{t.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input id={k} type={t} value={d[k] || ''} maxLength={k === 'phone' ? 10 : undefined}
                onChange={(e) => set(k, k === 'phone' ? e.target.value.replace(/\D/g, '') : e.target.value)} aria-invalid={!!errs[k]} />
            )}
            {errs[k] && <p className="err">{errs[k]}</p>}
          </div>
        ))}
      </div>
      <button className="btn primary" style={{ width: '100%' }} disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      <p className="center muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
