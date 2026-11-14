import { motion } from 'framer-motion';
import { FaCheckCircle, FaFlask } from 'react-icons/fa';
import { DemoRequestButton } from './DemoRequestButton';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative bg-[#0D1B3E]/80 border border-white/8 backdrop-blur-sm rounded-2xl overflow-hidden hover:border-white/20 hover:shadow-xl transition-all duration-300"
      style={{ boxShadow: `0 0 0 0px ${product.accentColor}` }}
    >
      {/* Header gradient */}
      <div className={`bg-gradient-to-br ${product.bgGradient} p-6 pb-8 relative`}>
        <product.icon size={48} className="mb-3 text-white" aria-hidden="true" />
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/10 text-[#A8B2C5]">
              {product.category}
            </span>
          </div>
          <span
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              background: `${product.accentColor}20`,
              color: product.accentColor,
              border: `1px solid ${product.accentColor}40`,
            }}
          >
            <FaFlask size={10} />
            {product.status}
          </span>
        </div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#0D1B3E]/80 to-transparent" />
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-[#A8B2C5] text-sm leading-relaxed mb-5">{product.description}</p>

        <ul className="space-y-2 mb-6">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-white/80">
              <FaCheckCircle size={14} style={{ color: product.accentColor }} className="flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <DemoRequestButton
          productName={product.name}
          className="w-full inline-flex items-center justify-center rounded-xl border-2 px-4 py-2 text-sm font-semibold transition-all hover:bg-[#087BFF] hover:text-white"
          style={{ borderColor: product.accentColor, color: product.accentColor }}
        />
      </div>
    </motion.div>
  );
}

