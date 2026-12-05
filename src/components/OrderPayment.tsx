'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function OrderPayment({ orderId, method, pixCode, qrSvg }: { orderId: string; method: 'pix' | 'card'; pixCode: string | null; qrSvg: string | null }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  // acompanha o status até o webhook confirmar
  useEffect(() => {
    let stop = false;
    let delay = 2000;
    const tick = async () => {
      if (stop) return;
      const r = await fetch(`/api/pedido/${orderId}`, { cache: 'no-store' }).catch(() => null);
      const d = r && r.ok ? await r.json() : null;
      if (d && d.status !== 'pending_payment') { router.refresh(); return; }
      delay = Math.min(delay * 1.4, 10000);
      setTimeout(tick, delay);
    };
    const t = setTimeout(tick, delay);
    return () => { stop = true; clearTimeout(t); };
  }, [orderId, router]);

  async function simulate(outcome: 'approved' | 'declined') {
    setBusy(true); setMsg(null);
    const r = await fetch('/api/psp-sandbox/simular', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ order_id: orderId, outcome }) });
    if (!r.ok) { setMsg('O banco de teste não respondeu. Tente de novo.'); setBusy(false); return; }
    setMsg(outcome === 'approved' ? 'Pagamento enviado. Confirmando…' : 'Pagamento recusado pelo banco de teste.');
    setTimeout(() => router.refresh(), 700);
  }

  return (
    <div className="flex flex-col gap-5 rounded-[4px] border border-clay/50 bg-surface p-6" data-testid="pagamento-pendente">
      {method === 'pix' && pixCode ? (
        <>
          <span className="display text-[30px]">Pague com Pix</span>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* SVG do QR gerado no servidor pela biblioteca qrcode a partir do código do PSP; sem entrada do usuário. */}
            {/* nosemgrep: typescript.react.security.audit.react-dangerouslysetinnerhtml.react-dangerouslysetinnerhtml */}
            {qrSvg ? <div className="h-44 w-44 shrink-0 rounded-[4px] bg-[#f0e6da] p-2" dangerouslySetInnerHTML={{ __html: qrSvg }} aria-label="QR Code do Pix de demonstração" role="img" /> : null}
            <div className="flex min-w-0 flex-col gap-2">
              <span className="label">Pix copia e cola</span>
              <code className="block max-h-24 overflow-auto break-all rounded-[4px] bg-bg p-3 text-[12px] text-ink-2">{pixCode}</code>
              <button type="button" className="btn btn-ghost w-fit" onClick={() => navigator.clipboard?.writeText(pixCode).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); })}>
                {copied ? 'Copiado' : 'Copiar código'}
              </button>
            </div>
          </div>
        </>
      ) : (
        <span className="display text-[30px]">Cartão de teste</span>
      )}
      <div className="flex flex-col gap-3 border-t border-line pt-5">
        <span className="label">Banco de teste (sandbox)</span>
        <p className="text-[13px] text-muted">Esta loja é uma demonstração. Simule a resposta do banco; a confirmação chega por webhook assinado, como num PSP real.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-clay" disabled={busy} onClick={() => simulate('approved')} data-testid="simular-aprovado">Simular pagamento aprovado</button>
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => simulate('declined')} data-testid="simular-recusado">Simular recusa</button>
        </div>
        {msg ? <p className="text-[14px] text-ink-2" role="status">{msg}</p> : null}
      </div>
    </div>
  );
}
