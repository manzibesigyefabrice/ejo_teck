import { motion } from 'framer-motion';
import { FaEye, FaBullseye } from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { values } from '../data/values';
import { processSteps } from '../data/process';

export function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#12C8E8]/8 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            About EJO TECK
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Building Digital Solutions{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              That Matter
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto"
          >
            EJO TECK is a technology company focused on helping businesses grow through innovative digital solutions from Musanze, Rwanda.
          </motion.p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <SectionHeading
                label="Who We Are"
                title="A Modern Digital Solutions Company"
                align="left"
              />
              <div className="space-y-4 text-[#A8B2C5] leading-relaxed">
                <p>
                  EJO TECK is a technology company focused on helping businesses grow through innovative digital solutions. We combine website development, custom software development, business automation, UI/UX design, and digital marketing to help organizations improve their online presence and business operations.
                </p>
                <p>
                  We do not simply build websites. We create technology solutions that solve real business challenges — from helping a hotel manage its bookings, to helping a restaurant go digital, to helping a retailer track its inventory in real time.
                </p>
                <p>
                  Based in Musanze, Northern Province, Rwanda, we serve businesses across a wide range of industries: hospitality, retail, education, startups, and organizations seeking digital transformation.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Hotels & Tourism', icon: '🏨', color: '#087BFF' },
                  { label: 'Restaurants', icon: '🍽️', color: '#12C8E8' },
                  { label: 'Retail & Shops', icon: '🛒', color: '#6366F1' },
                  { label: 'Schools', icon: '🎓', color: '#10B981' },
                  { label: 'Startups', icon: '🚀', color: '#F59E0B' },
                  { label: 'Organizations', icon: '🏢', color: '#EC4899' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#0D1B3E]/80 border border-white/8 rounded-2xl p-4 flex items-center gap-3"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-medium text-white">{item.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-gradient-to-b from-[#10172E] to-[#0D1627]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Our Story"
            title="Connecting Business Challenges With Technology Solutions"
          />
          <ScrollReveal>
            <p className="text-[#A8B2C5] text-lg leading-relaxed">
              EJO TECK was founded with a clear purpose: to bridge the gap between business challenges and practical technology solutions in Rwanda and beyond. We saw that many businesses — especially small and medium enterprises — struggled to access reliable, affordable, and effective digital tools.
            </p>
            <p className="text-[#A8B2C5] text-lg leading-relaxed mt-4">
              We set out to change that. By combining technical expertise with a genuine understanding of how businesses operate, we build solutions that are not just technically sound — but truly useful, accessible, and built to grow with the businesses we serve.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="relative bg-gradient-to-br from-[#087BFF]/20 to-[#12C8E8]/10 border border-[#087BFF]/30 rounded-2xl p-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#087BFF]/10 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-[#087BFF]/20 flex items-center justify-center mb-5">
                    <FaEye size={24} className="text-[#087BFF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="text-[#A8B2C5] leading-relaxed">
                    To become a trusted technology partner in Rwanda and beyond, helping businesses achieve growth through innovative digital solutions that simplify operations and create new opportunities.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="relative bg-gradient-to-br from-[#12C8E8]/20 to-[#087BFF]/10 border border-[#12C8E8]/30 rounded-2xl p-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#12C8E8]/10 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-[#12C8E8]/20 flex items-center justify-center mb-5">
                    <FaBullseye size={24} className="text-[#12C8E8]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                  <p className="text-[#A8B2C5] leading-relaxed">
                    To empower businesses with accessible, reliable, and effective technology solutions that simplify operations, improve customer experiences, and create opportunities for growth.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gradient-to-b from-[#0D1627] to-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Core Values"
            title="The Principles That Guide Us"
            subtitle="Our values are not just words on a wall — they are the foundation of every decision we make and every solution we build."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={i * 0.1}>
                  <div className="bg-[#0D1B3E]/80 border border-white/8 rounded-2xl p-6 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: `${value.color}20` }}
                    >
                      <Icon size={22} style={{ color: value.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-[#A8B2C5] leading-relaxed">{value.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Approach"
            title="How We Work With You"
            subtitle="A client-centered process that keeps you involved and informed at every step."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.step} delay={i * 0.1}>
                  <div className="flex gap-4 bg-[#0D1B3E]/60 border border-white/8 rounded-2xl p-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${step.color}20` }}
                    >
                      <Icon size={18} style={{ color: step.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: step.color }}>0{step.step}</span>
                        <h3 className="text-sm font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-xs text-[#A8B2C5] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
