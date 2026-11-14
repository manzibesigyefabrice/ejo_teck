import { motion } from 'framer-motion';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  titleClassName?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  titleClassName = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div className={`mb-12 ${isCenter ? 'text-center' : 'text-left'}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`inline-flex items-center gap-2 mb-4 ${isCenter ? 'justify-center' : ''}`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-[#087BFF] to-[#12C8E8]" />
          <span className="text-[#12C8E8] text-sm font-semibold tracking-widest uppercase">
            {label}
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-[#12C8E8] to-[#087BFF]" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 ${
          titleClassName
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-[#A8B2C5] text-lg max-w-2xl leading-relaxed ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
