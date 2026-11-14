import { useState, type FormEvent } from 'react';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';
import { CONTACT } from '../data/contact';

interface DemoRequestButtonProps {
  productName?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function DemoRequestButton({ productName, className = '', style }: DemoRequestButtonProps) {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState('');

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hello EJO TECK, I would like to request a demo${productName ? ` for ${productName}` : ''}. My phone number is ${phone}.`;
    const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setOpen(false);
    setPhone('');
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} style={style}>
        Request a Demo
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={() => setOpen(false)}>
          <form onSubmit={submitRequest} onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-2xl border border-white/10 bg-[#10172E] p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Request a Demo</h2>
                <p className="mt-1 text-sm text-[#A8B2C5]">{productName ? `For ${productName}. ` : ''}Enter your phone number and continue to WhatsApp.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-[#A8B2C5] hover:text-white"><FaTimes /></button>
            </div>
            <label htmlFor="demo-phone" className="mb-2 block text-sm font-medium text-[#A8B2C5]">Phone number</label>
            <input id="demo-phone" type="tel" required autoFocus value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+250 7XX XXX XXX" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#7D8AA3] focus:border-[#12C8E8] focus:outline-none" />
            <button type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white transition hover:bg-[#1FBD5B]"><FaWhatsapp size={18} /> Continue to WhatsApp</button>
          </form>
        </div>
      )}
    </>
  );
}
