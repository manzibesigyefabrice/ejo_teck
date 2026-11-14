import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { CONTACT } from '../data/contact';

const schema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().optional(),
  message: z.string().min(20, 'Please describe your project (at least 20 characters)'),
});

type FormData = z.infer<typeof schema>;

const serviceOptions = [
  'Web Development',
  'Software Development',
  'UI/UX Design',
  'Digital Marketing',
  'Business Automation',
  'Maintenance & Support',
  'Other',
];

const budgetOptions = [
  'Under $500',
  '$500 - $1,000',
  '$1,000 - $3,000',
  '$3,000 - $5,000',
  '$5,000+',
  'Not sure yet',
];

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    setStatus('loading');

    const subject = `Website inquiry from ${data.fullName}`;
    const body = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Company: ${data.company || 'Not provided'}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget || 'Not provided'}`,
      '',
      'Project description:',
      data.message,
    ].join('\n');
    const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setStatus('success');
    reset();
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
          <FaCheckCircle size={40} className="text-emerald-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
        <p className="text-[#A8B2C5] max-w-sm mb-6">
          Your email app should open with your message addressed to . Send it there to complete your inquiry.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="px-6 py-2.5 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white text-sm font-semibold rounded-xl"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-[#A8B2C5] focus:outline-none focus:border-[#087BFF] focus:bg-white/8 transition-all duration-200';
  const errorClass = 'text-red-400 text-xs mt-1';
  const labelClass = 'block text-sm font-medium text-[#A8B2C5] mb-1.5';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input {...register('fullName')} placeholder="Your full name" className={inputClass} />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input {...register('email')} type="email" placeholder="your@email.com" className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Phone Number</label>
          <input {...register('phone')} placeholder="+250 XXX XXX XXX" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Company Name</label>
          <input {...register('company')} placeholder="Your company" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Service Required *</label>
          <select {...register('service')} className={`${inputClass} cursor-pointer`}>
            <option value="" className="bg-[#10172E]">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s} className="bg-[#10172E]">{s}</option>
            ))}
          </select>
          {errors.service && <p className={errorClass}>{errors.service.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Project Budget (Optional)</label>
          <select {...register('budget')} className={`${inputClass} cursor-pointer`}>
            <option value="" className="bg-[#10172E]">Select range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b} className="bg-[#10172E]">{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Project Description *</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder="Tell us about your project, goals, and any specific requirements..."
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
          <FaExclamationCircle size={16} className="text-red-400 flex-shrink-0" />
          <p className="text-red-400 text-sm">Something went wrong. Please try again or contact us directly.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
      >
        {status === 'loading' ? (
          <><FaSpinner size={18} className="animate-spin" /> Sending...</>
        ) : (
          <><FaPaperPlane size={18} /> Send Message</>
        )}
      </button>

      <p className="text-xs text-[#A8B2C5] text-center">
        We typically respond within 24 hours. Your information is kept private.
      </p>
    </form>
  );
}

