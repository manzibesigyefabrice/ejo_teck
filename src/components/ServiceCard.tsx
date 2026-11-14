import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import type { Service } from '../data/services';

interface ServiceCardProps {
  service: Service;
  index?: number;
  compact?: boolean;
}

export function ServiceCard({ service, index = 0, compact = false }: ServiceCardProps) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative bg-[#0D1B3E]/60 border border-white/8 backdrop-blur-sm rounded-2xl p-6 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      {/* Gradient top border on hover */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Icon */}
      <div
        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-gradient-to-br ${service.color} bg-opacity-20`}
      >
        <Icon className="text-white" size={22} />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#12C8E8] transition-colors duration-300">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-[#A8B2C5] text-sm leading-relaxed mb-4">{service.description}</p>

      {!compact && (
        <>
          {/* Features */}
          <ul className="space-y-1.5 mb-5">
            {service.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#A8B2C5]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#12C8E8] flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Link
            to={`/services`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087BFF] hover:text-[#12C8E8] transition-colors duration-200 group/link"
          >
            Learn more
            <FaArrowRight
              size={14}
              className="group-hover/link:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </>
      )}
    </motion.div>
  );
}
