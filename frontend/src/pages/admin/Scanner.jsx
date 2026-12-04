import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { verifyTicket } from '../../services/ticketService.js';

export default function Scanner() {
  const [res, setRes] = useState(null);
  const [code, setCode] = useState('');
  const [on, setOn] = useState(false);
  const qr = useRef(null);
  const busy = useRef(false);

  const check = async (c) => {
    if (busy.current || !c.trim()) return;
    busy.current = true;
    try { setRes(await verifyTicket(c.trim())); } catch (e) { setRes({ valid: false, reason: e.message }); }
    setTimeout(() => { busy.current = false; }, 2000);
  };
  const start = async () => {
    qr.current = new Html5Qrcode('reader');
    try { await qr.current.start({ facingMode: 'environment' }, { fps: 10, qrbox: 240 }, check); setOn(true); }
    catch { setRes({ valid: false, reason: 'Camera not available. Use manual entry.' }); }
  };
  const stop = async () => { try { await qr.current?.stop(); } catch { /* already stopped */ } setOn(false); };
  useEffect(() => () => { qr.current?.isScanning && qr.current.stop().catch(() => {}); }, []);

  return (
    <>
      <h1>Gate scanner</h1>
      <div id="reader" style={{ maxWidth: 360 }} />
      <div className="row" style={{ margin: '12px 0' }}>
        {on ? <button className="btn danger" onClick={stop}>Stop camera</button> : <button className="btn primary" onClick={start}>Start camera</button>}
      </div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); check(code); setCode(''); }}>
        <input style={{ maxWidth: 360 }} aria-label="Ticket code" placeholder="Or paste ticket code" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn ghost">Verify</button>
      </form>
      {res && (
        <div className={'verdict ' + (res.valid ? 'ok' : 'bad')} role="status">
          <h2>{res.valid ? 'Valid. Allow entry' : 'Invalid. Reject entry'}</h2>
          {res.ticket && <p>{res.ticket.user?.name} · {res.ticket.user?.roll}<br />{res.ticket.event?.title}</p>}
          {!res.valid && <p>{res.reason}</p>}
        </div>
      )}
    </>
  );
}
