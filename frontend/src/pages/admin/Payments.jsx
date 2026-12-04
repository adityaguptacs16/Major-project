import { useEffect, useState } from 'react';
import Loader from '../../components/Loader.jsx';
import { getPayments } from '../../services/paymentService.js';
import { formatDateTime } from '../../utils/formatDate.js';

export default function Payments() {
  const [list, setList] = useState(null);
  useEffect(() => { getPayments().then(setList); }, []);
  if (!list) return <Loader />;
  const total = list.reduce((s, p) => s + p.amount, 0);
  return (
    <>
      <h1>Payments</h1>
      <div className="stats"><div className="stat"><b>₹{total}</b>Total revenue</div><div className="stat"><b>{list.length}</b>Transactions</div></div>
      {list.length ? (
        <div className="scroll"><table>
          <thead><tr><th>Transaction</th><th>Student</th><th>Event</th><th>Method</th><th>Amount</th><th>Time</th></tr></thead>
          <tbody>{list.map((p) => (
            <tr key={p.id}><td>{p.txnId}</td><td>{p.user?.name}</td><td>{p.event?.title}</td><td>{p.method}</td><td>₹{p.amount}</td><td>{formatDateTime(p.createdAt)}</td></tr>
          ))}</tbody>
        </table></div>
      ) : <p className="muted">No payments yet.</p>}
    </>
  );
}
