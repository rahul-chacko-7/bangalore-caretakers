import { useEffect, useRef } from 'react';
import { Phone, X } from 'lucide-react';
import { GENERAL_INFO } from '../data/keywordsData';

// Care enquiries are taken by phone only.
export default function LeadCaptureModal({ isOpen, onClose, defaultService = 'elderly care' }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const main = document.getElementById('main-content');
    const wasInert = main?.inert;
    if (main) main.inert = true;
    dialog.current?.querySelector('a[href]')?.focus();
    const handleKey = event => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key !== 'Tab') return;
      const items = [...dialog.current.querySelectorAll('button, input, select, a[href]')].filter(item => !item.disabled && item.getClientRects().length);
      const first = items[0]; const last = items.at(-1);
      if (event.shiftKey && (document.activeElement === first || !dialog.current.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.current.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = previousOverflow; if (main) main.inert = wasInert; previous?.focus(); };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="inquiry-title" aria-describedby="inquiry-description" className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-2xl shadow-2xl">
      <div className="bg-brand-blue text-white p-5 flex items-center justify-between"><h2 id="inquiry-title" className="text-lg font-bold">Talk to our care team</h2><button type="button" onClick={onClose} aria-label="Close dialog" className="p-2"><X /></button></div>
      <div className="p-6 space-y-4 text-center">
        <p id="inquiry-description" className="text-slate-700">Call our care team to discuss <strong>{defaultService}</strong>. Phone lines are open 24/7.</p>
        <a href={`tel:${GENERAL_INFO.phoneRaw}`} className="btn-phone w-full text-lg"><Phone className="w-5 h-5" />Call {GENERAL_INFO.phone}</a>
        <p className="text-sm text-slate-600">Share the person's age, health condition, the help needed each day and your area in Bangalore.</p>
      </div>
    </div>
  </div>;
}
