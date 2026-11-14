import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaTag } from 'react-icons/fa';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const categoryIcons: Record<string, string> = {
  'Business Websites': '🏢',
  'E-commerce': '🛒',
  'Web Applications': '🖥️',
  'Management Systems': '📊',
  'UI/UX Design': '🎨',
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-[#0D1B3E]/80 border border-white/8 rounded-2xl overflow-hidden hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      {/* Visual placeholder */}
      <div
        className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.accentColor}18, ${project.accentColor}08)`,
        }}
      >
        <div className="text-6xl opacity-70">{categoryIcons[project.category] || '💻'}</div>
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${project.accentColor} 1px, transparent 1px), linear-gradient(90deg, ${project.accentColor} 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
        {/* Demo badge */}
        {project.isDemo && (
          <div className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-[#A8B2C5] border border-white/10">
            Demo Project
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: `${project.accentColor}20`, color: project.accentColor }}
          >
            {project.category}
          </span>
          <FaExternalLinkAlt size={14} className="text-[#A8B2C5] opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#12C8E8] transition-colors duration-200">
          {project.name}
        </h3>
        <p className="text-[#A8B2C5] text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/5 text-[#A8B2C5] border border-white/8"
            >
              <FaTag size={8} />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
