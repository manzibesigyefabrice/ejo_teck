import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaGlobe,
  FaBolt,
  FaShieldAlt,
  FaLightbulb,
  FaChartLine,
  FaUsers,
} from 'react-icons/fa';
const ArrowRight = FaArrowRight;
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { processSteps } from '../data/process';

const advantages = [
  {
    icon: FaLightbulb,
    title: 'Business-Focused Solutions',
    desc: 'We focus on solving real business problems, not just delivering software.',
    color: '#087BFF',
  },
  {
    icon: FaChartLine,
    title: 'Affordable Technology',
    desc: 'Accessible solutions designed for growing businesses at every stage.',
    color: '#12C8E8',
  },
  {
    icon: FaGlobe,
    title: 'Modern Development',
    desc: 'We use the latest technologies and professional design practices.',
    color: '#6366F1',
  },
  {
    icon: FaUsers,
    title: 'Customer-Centered',
    desc: 'We involve clients throughout the entire development process.',
    color: '#10B981',
  },
  {
    icon: FaShieldAlt,
    title: 'Long-Term Support',
    desc: 'We help clients maintain and improve their solutions after launch.',
    color: '#F59E0B',
  },
  {
    icon: FaBolt,
    title: 'Scalable Solutions',
    desc: 'We build solutions that grow alongside your business.',
    color: '#EC4899',
  },
];

const testimonials = [
  {
    name: 'DUSHIME Chrstian',
    role: 'Business Owner',
    text: 'Real testimonials will appear here from our satisfied clients.',
    rating: 5,
  },
  {
    name: 'Alexis kuro',
    role: 'Hotel Manager',
    text: 'Real testimonials will appear here from our satisfied clients.',
    rating: 5,
  },
  {
    name: 'NIZEYIMANA Jean paul',
    role: 'Restaurant Owner',
    text: 'Real testimonials will appear here from our satisfied clients.',
    rating: 5,
  },
];

export function Home() {
  return (
    <div>
      {/* =================== HERO =================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[#10172E]" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] via-[#10172E] to-[#060C1A]" />

        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#087BFF]/12 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#12C8E8]/8 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#087BFF 1px, transparent 1px), linear-gradient(90deg, #087BFF 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#12C8E8] animate-pulse" />
              INNOVATION • TECHNOLOGY • GROWTH
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Building Digital{' '}
              <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
                Solutions
              </span>{' '}
              That Move Businesses Forward.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#A8B2C5] text-lg leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              We design, develop, and deliver innovative digital solutions that help businesses work smarter, connect better, and grow faster.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4 mb-10"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] transition-all duration-200"
              >
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all duration-200"
              >
                Explore Our Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center justify-center gap-2 text-sm text-[#A8B2C5]"
            >
              <FaCheckCircle size={16} className="text-[#12C8E8]" />
              <span>Your Partner in Digital Transformation.</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#10172E] to-transparent" />
      </section>

      {/* =================== COMPANY INTRO =================== */}
      <section className="py-16 bg-[#10172E] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '6+', label: 'Services Offered' },
              { value: '4', label: 'Digital Products' },
              { value: '100%', label: 'Client-Focused' },
              { value: '24/7', label: 'Support Ready' },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div>
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#A8B2C5]">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================== SERVICES =================== */}
      <section className="py-24 bg-gradient-to-b from-[#10172E] to-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Do"
            title="Digital Solutions For Every Business"
            subtitle="From modern websites to powerful business software — we deliver technology solutions that make a real difference."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.03] transition-all duration-200"
            >
              View All Services <FaArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =================== STARTING PRICES =================== */}
      <section className="py-20 bg-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Website Pricing"
            title="Clear Starting Prices"
            subtitle="Know what to expect before we begin. Final pricing depends on your specific features and project requirements."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Portfolio Website', price: '$150', description: 'Showcase your work and experience online.', pages: 'Up to 5 pages', time: '1–2 weeks', includes: ['Mobile-friendly design', 'Gallery or project showcase', 'Contact form'] },
              { name: 'Professional Website', price: '$400', description: 'Present your business with a polished website.', pages: 'Up to 8 pages', time: '2–3 weeks', includes: ['Custom business design', 'Services and about pages', 'Contact form and map'] },
              { name: 'E-commerce Website', price: '$700', description: 'Sell products and manage online orders.', pages: 'Up to 10 pages', time: '3–5 weeks', includes: ['Product catalog', 'Cart and order flow', 'Payment setup'] },
              { name: 'Management System', price: '$1,000', description: 'Manage your business operations with a tailored system.', pages: 'Scope-based', time: '4–8 weeks', includes: ['Custom dashboard', 'User and data management', 'Reports and workflows'] },
            ].map((plan) => (
              <div key={plan.name} className="flex flex-col rounded-2xl border border-white/10 bg-[#10172E] p-6">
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
                <Link to="/contact" className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087BFF] to-[#12C8E8] px-5 py-3 font-semibold text-white transition hover:scale-[1.03]">
                  Get Started <FaArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[#A8B2C5]">Page counts and timelines are estimates. Final scope, delivery date, hosting, domain, and third-party fees are confirmed after discussing your requirements.</p>
        </div>
      </section>

      {/* =================== WHY CHOOSE US =================== */}
      <section className="py-24 bg-gradient-to-b from-[#0D1627] to-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why EJO TECK"
            title="Why Businesses Choose Us"
            subtitle="We combine technical expertise with a deep understanding of business to deliver solutions that truly work."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <ScrollReveal key={adv.title} delay={i * 0.08}>
                  <div className="bg-[#0D1B3E]/60 border border-white/8 rounded-2xl p-6 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${adv.color}20` }}
                    >
                      <Icon size={20} style={{ color: adv.color }} />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{adv.title}</h3>
                    <p className="text-sm text-[#A8B2C5] leading-relaxed">{adv.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================== PORTFOLIO PREVIEW =================== */}
      <section className="py-24 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Work"
            title="Selected Projects"
            subtitle="A glimpse of what we build — from business websites to complex management systems."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.03] transition-all duration-200"
            >
              View Full Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =================== PROCESS =================== */}
      <section className="py-24 bg-gradient-to-b from-[#10172E] to-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="How We Work"
            title="Our Development Process"
            subtitle="A structured, transparent approach that keeps you informed and in control at every stage."
          />
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#087BFF]/30 to-transparent" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {processSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <ScrollReveal key={step.step} delay={i * 0.1}>
                    <div className="text-center">
                      <div
                        className="relative w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                        style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
                      >
                        <Icon size={24} style={{ color: step.color }} />
                        <span
                          className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                          style={{ background: step.color }}
                        >
                          {step.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-xs text-[#A8B2C5] leading-relaxed">{step.description}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================== TESTIMONIALS =================== */}
      <section className="py-24 bg-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            subtitle="Real feedback from businesses we've helped grow through digital solutions."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-[#0D1B3E]/80 border border-white/8 rounded-2xl p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <FaStar key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-[#A8B2C5] text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#087BFF] to-[#12C8E8] flex items-center justify-center text-white text-sm font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-[#A8B2C5]">{t.role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================== CONTACT CTA =================== */}
      <section className="py-24 bg-gradient-to-br from-[#10172E] to-[#0D1B3E] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#087BFF]/8 to-[#12C8E8]/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#12C8E8] animate-pulse" />
              Ready to Start?
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
              Let's Build Something{' '}
              <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
                Amazing Together
              </span>
            </h2>
            <p className="text-[#A8B2C5] text-lg mb-8">
              Have a project in mind? Tell us about it and we'll help you turn it into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] transition-all duration-200"
              >
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-200"
              >
                Explore Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
