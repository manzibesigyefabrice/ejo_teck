import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { ScrollReveal } from '../components/ScrollReveal';
import { CONTACT } from '../data/contact';

export function Contact() {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              Great Together
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto"
          >
            Have a project in mind? We'd love to hear about it. Tell us your goals and we'll craft the right solution.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>

                {/* WhatsApp CTA */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-green-500/15 border border-green-500/30 rounded-2xl hover:bg-green-500/20 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <FaWhatsapp size={22} className="text-green-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Chat on WhatsApp</div>
                    <div className="text-xs text-green-400">We typically respond within hours</div>
                  </div>
                </a>

                {/* Contact Details */}
                <div className="space-y-4">
                  {[
                    { icon: FaMapMarkerAlt, label: 'Location', value: CONTACT.location, color: '#087BFF', href: null },
                    { icon: FaEnvelope, label: 'Email', value: CONTACT.email, color: '#12C8E8', href: `mailto:${CONTACT.email}` },
                    { icon: FaPhoneAlt, label: 'Phone', value: CONTACT.phone, color: '#10B981', href: `tel:${CONTACT.phone}` },
                  ].map(({ icon: Icon, label, value, color, href }) => (
                    <div key={label} className="flex items-start gap-4 p-4 bg-[#0D1B3E]/60 border border-white/8 rounded-xl">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}20` }}
                      >
                        <Icon size={18} style={{ color }} />
                      </div>
                      <div>
                        <div className="text-xs text-[#A8B2C5] mb-0.5">{label}</div>
                        {href ? (
                          <a href={href} className="text-sm font-medium text-white hover:text-[#12C8E8] transition-colors">
                            {value}
                          </a>
                        ) : (
                          <div className="text-sm font-medium text-white">{value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-widest">Follow Us</h3>
                  <div className="flex gap-3">
                    {[
                      { Icon: FaFacebookF, href: CONTACT.social.facebook, label: 'Facebook', color: '#1877F2' },
                      { Icon: FaInstagram, href: CONTACT.social.instagram, label: 'Instagram', color: '#E1306C' },
                      { Icon: FaLinkedinIn, href: CONTACT.social.linkedin, label: 'LinkedIn', color: '#0A66C2' },
                      { Icon: FaGithub, href: CONTACT.social.github, label: 'GitHub', color: '#fff' },
                    ].map(({ Icon, href, label, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center hover:scale-110 transition-all duration-200"
                        style={{ '--hover-color': color } as React.CSSProperties}
                      >
                        <Icon size={16} className="text-[#A8B2C5] hover:text-white transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={0.15}>
                <div className="bg-[#0D1B3E]/80 border border-white/8 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                  <p className="text-sm text-[#A8B2C5] mb-6">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Location map */}
      <section className="py-16 bg-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Find Us"
            title="Based in Musanze, Rwanda"
            subtitle="Musanze, Northern Province, Rwanda — serving clients locally and beyond."
          />
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden border border-white/8 h-64 bg-[#0D1B3E]/60 relative">
              <iframe
                title="Map showing Musanze, Rwanda"
                src="https://maps.google.com/maps?q=Musanze%2C%20Rwanda&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps?sca_esv=fff435f816c61841&output=search&q=musanze&source=lnms&fbs=ACAhTvwdifjn2dKXmjtOfBxVFl_koHVe5RLSnJlTH2QYaq_YVasBLPBtvG3VWIWtzW8V6ge4hCO3LvIYGEH_VtDAaJ5GAO0GFd7N26li3LEjesF3tjmXsQIoUxBslBj05cQvVQMe6FGK7pBPFNSTba20b14b7DzCiM3NzmEwOpuNnZq9AOPI2n-zY8Oq4SZ2CpWfcLDFiZ2vlYoMD54sIj2DB7Oj1quctA&entry=mc&ved=1t:200715&ictx=111"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-[#0D1B3E] shadow-lg hover:bg-[#EAF4FF]"
              >
                <FaMapMarkerAlt className="text-[#087BFF]" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
