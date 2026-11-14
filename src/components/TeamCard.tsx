import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import type { TeamMember } from '../data/team';

interface TeamCardProps {
  member: TeamMember;
  index?: number;
}

export function TeamCard({ member, index = 0 }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group bg-[#0D1B3E]/80 border border-white/8 rounded-2xl overflow-hidden hover:border-white/20 hover:shadow-xl transition-all duration-300"
    >
      {/* Avatar header */}
      <div
        className="h-32 flex items-center justify-center relative"
        style={{
          background: `linear-gradient(135deg, ${member.gradientFrom}25, ${member.gradientTo}15)`,
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 translate-x-6 -translate-y-6"
          style={{ background: member.accentColor }}
        />
        <div
          className="absolute bottom-0 left-0 w-16 h-16 rounded-full opacity-10 -translate-x-4 translate-y-4"
          style={{ background: member.gradientTo }}
        />

        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg relative z-10"
          style={{
            background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})`,
            boxShadow: `0 8px 24px ${member.accentColor}40`,
          }}
        >
          {member.initials}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-0.5 group-hover:text-[#12C8E8] transition-colors duration-200">
          {member.name}
        </h3>
        <p className="text-sm font-semibold mb-4" style={{ color: member.accentColor }}>
          {member.role}
        </p>

        <ul className="space-y-2">
          {member.responsibilities.map((r) => (
            <li key={r} className="flex items-start gap-2 text-sm text-[#A8B2C5]">
              <FaCheckCircle
                size={13}
                className="flex-shrink-0 mt-0.5"
                style={{ color: member.accentColor }}
              />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
