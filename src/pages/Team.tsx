import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { TeamCard } from '../components/TeamCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { team } from '../data/team';

export function Team() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            The Team
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            The People Behind{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              EJO TECK
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto"
          >
            A passionate team of designers, developers, and business strategists united by a shared mission to help businesses grow through technology.
          </motion.p>
        </div>
      </section>

      {/* Team Cards */}
      <section className="py-24 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Team"
            title="Meet the Founding Team"
            subtitle="Four dedicated professionals bringing diverse expertise to every project."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-24 bg-gradient-to-b from-[#10172E] to-[#0D1627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="How We Work"
            title="Our Team Culture"
            subtitle="We believe great work comes from great teamwork, clear communication, and a shared commitment to excellence."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Collaborative by Nature',
                desc: 'Every project is a team effort. We share knowledge, support each other, and work together toward shared goals.',
                color: '#087BFF',
                icon: '🤝',
              },
              {
                title: 'Quality-First Mindset',
                desc: 'We hold ourselves to high standards — from the first wireframe to the final line of code and beyond.',
                color: '#12C8E8',
                icon: '⭐',
              },
              {
                title: 'Always Learning',
                desc: 'Technology evolves quickly. We stay current with the latest tools, trends, and best practices in our field.',
                color: '#6366F1',
                icon: '📚',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.12}>
                <div className="bg-[#0D1B3E]/80 border border-white/8 rounded-2xl p-6 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-[#A8B2C5] leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0D1627]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionHeading
            title="Work With Our Team"
            subtitle="Ready to partner with a dedicated team that cares about your success? Let's talk."
          />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] transition-all duration-200"
          >
            Start a Project <FaArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
