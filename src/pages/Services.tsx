import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaChartLine } from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { services } from '../data/services';

export function Services() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            What We Offer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Digital Services That{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              Drive Growth
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto"
          >
            From web development to digital marketing — we provide end-to-end technology solutions tailored to your business needs.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isEven = i % 2 === 0;
            return (
              <ScrollReveal key={service.id} delay={0.1}>
                <div
                  id={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Text side */}
                  <div className={isEven ? '' : 'lg:col-start-2'}>
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 bg-gradient-to-br ${service.color}`}>
                      <Icon className="text-white" size={26} />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">{service.title}</h2>
                    <p className="text-[#A8B2C5] leading-relaxed mb-6">{service.description}</p>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">What's Included</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((f) => (
                          <div key={f} className="flex items-center gap-2">
                            <FaCheckCircle size={14} className="text-[#12C8E8] flex-shrink-0" />
                            <span className="text-sm text-[#A8B2C5]">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Business Benefits</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.benefits.map((b) => (
                          <span
                            key={b}
                            className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-[#087BFF]/15 text-[#12C8E8] border border-[#087BFF]/20"
                          >
                            <FaChartLine size={10} /> {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.03] transition-all duration-200"
                    >
                      Get Started <FaArrowRight size={16} />
                    </Link>
                  </div>

                  {/* Visual side */}
                  <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                    <div
                      className={`rounded-2xl p-8 h-64 flex items-center justify-center bg-gradient-to-br ${service.color} bg-opacity-10 border border-white/8 relative overflow-hidden`}
                      style={{ background: `linear-gradient(135deg, ${service.color.includes('blue') ? '#087BFF' : '#12C8E8'}12, transparent)` }}
                    >
                      <div
                        className="absolute inset-0 opacity-5"
                        style={{
                          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                          backgroundSize: '30px 30px',
                        }}
                      />
                      <Icon size={80} className="text-white opacity-20" />
                      <div className={`absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br ${service.color} opacity-20 blur-xl`} />
                    </div>
                  </div>
                </div>
                {i < services.length - 1 && (
                  <div className="border-t border-white/5 pt-8" />
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Website pricing */}
      <section className="py-20 bg-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Website Pricing"
            title="Clear Starting Prices"
            subtitle="Choose the website package that fits your needs. Final pricing may vary based on features and project requirements."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Portfolio Website', price: '$150', description: 'A clean online portfolio to showcase your work.', pages: 'Up to 5 pages', time: '1–2 weeks', includes: ['Mobile-friendly design', 'Gallery or project showcase', 'Contact form'] },
              { name: 'Professional Website', price: '$400', description: 'A polished website for your business or organization.', pages: 'Up to 8 pages', time: '2–3 weeks', includes: ['Custom business design', 'Services and about pages', 'Contact form and map'] },
              { name: 'E-commerce Website', price: '$700', description: 'An online store for products, orders, and customers.', pages: 'Up to 10 pages', time: '3–5 weeks', includes: ['Product catalog', 'Cart and order flow', 'Payment setup'] },
              { name: 'Management System', price: '$1,000', description: 'A tailored system to manage your business operations.', pages: 'Scope-based', time: '4–8 weeks', includes: ['Custom dashboard', 'User and data management', 'Reports and workflows'] },
            ].map((plan) => (
              <div key={plan.name} className="rounded-2xl border border-white/10 bg-[#10172E] p-6 flex flex-col">
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <p className="mt-4 text-4xl font-extrabold text-[#12C8E8]">{plan.price}</p>
                <p className="mt-3 mb-6 text-sm leading-relaxed text-[#A8B2C5]">{plan.description}</p>
                <div className="mb-4 space-y-2 text-sm text-white/90">
                  <p><span className="font-semibold text-white">Pages:</span> {plan.pages}</p>
                  <p><span className="font-semibold text-white">Estimated time:</span> {plan.time}</p>
                </div>
                <ul className="mb-6 space-y-2 text-sm text-[#A8B2C5]">
                  {plan.includes.map((item) => <li key={item} className="flex gap-2"><FaCheckCircle className="mt-0.5 shrink-0 text-[#12C8E8]" />{item}</li>)}
                </ul>
                <Link
                  to="/contact"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087BFF] to-[#12C8E8] px-5 py-3 font-semibold text-white transition hover:scale-[1.03]"
                >
                  Get Started <FaArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[#A8B2C5]">Page counts and timelines are estimates. Final scope, delivery date, hosting, domain, and third-party fees are confirmed after discussing your requirements.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionHeading
            title="Not Sure Which Service You Need?"
            subtitle="Tell us about your business and we'll recommend the right solution for you."
          />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] transition-all duration-200"
          >
            Talk to Us <FaArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
