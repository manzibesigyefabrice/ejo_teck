import { motion } from 'framer-motion';
import { FaCheckCircle, FaFlask } from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { products } from '../data/products';
import { DemoRequestButton } from '../components/DemoRequestButton';

export function Products() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#087BFF]/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Digital Products
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Industry-Specific{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              Software Solutions
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto mb-6"
          >
            Purpose-built digital platforms designed to solve real challenges in hospitality, retail, restaurant, and business management.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm"
          >
            <FaFlask size={14} />
            All products are currently in development. Request a demo to learn more.
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {products.map((product, i) => {
            const isEven = i % 2 === 0;
            return (
              <ScrollReveal key={product.id} delay={0.1}>
                <div
                  id={product.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    !isEven ? 'lg:grid-flow-dense' : ''
                  }`}
                >
                  {/* Info */}
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      <product.icon size={36} aria-hidden="true" />
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full"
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
                    <span className="text-xs font-medium text-[#A8B2C5] uppercase tracking-widest mb-2 block">
                      {product.category}
                    </span>
                    <h2 className="text-3xl font-bold text-white mb-4">{product.name}</h2>
                    <p className="text-[#A8B2C5] leading-relaxed mb-6">{product.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                      {product.features.map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <FaCheckCircle size={14} style={{ color: product.accentColor }} className="flex-shrink-0" />
                          <span className="text-sm text-[#A8B2C5]">{f}</span>
                        </div>
                      ))}
                    </div>

                    <DemoRequestButton
                      productName={product.name}
                      className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl shadow-lg transition-all duration-200 hover:scale-[1.03]"
                      style={{
                        background: `linear-gradient(135deg, ${product.accentColor}, ${product.accentColor}cc)`,
                        color: 'white',
                        boxShadow: `0 8px 24px ${product.accentColor}30`,
                      }}
                    />
                  </div>

                  {/* Visual */}
                  <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div
                      className="rounded-2xl p-8 relative overflow-hidden border border-white/8"
                      style={{
                        background: `linear-gradient(135deg, ${product.accentColor}15, ${product.accentColor}05)`,
                      }}
                    >
                      {/* Mock dashboard */}
                      <div className="bg-[#0D1B3E]/80 rounded-xl p-4 border border-white/8">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white">{product.name}</div>
                          <product.icon size={36} aria-hidden="true" />
                        </div>
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {['Active', 'Pending', 'Done'].map((s, j) => (
                            <div key={s} className="text-center bg-white/5 rounded-lg py-2">
                              <div className="text-lg font-bold" style={{ color: product.accentColor }}>
                                {[12, 5, 48][j]}
                              </div>
                              <div className="text-[10px] text-[#A8B2C5]">{s}</div>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-1.5">
                          {product.features.slice(0, 4).map((f) => (
                            <div key={f} className="flex items-center gap-2 text-xs text-[#A8B2C5]">
                              <div className="w-1.5 h-1.5 rounded-full" style={{ background: product.accentColor }} />
                              {f}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div
                        className="absolute bottom-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30"
                        style={{ background: product.accentColor }}
                      />
                    </div>
                  </div>
                </div>
                {i < products.length - 1 && <div className="border-t border-white/5 pt-8" />}
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionHeading
            title="Interested in Our Products?"
            subtitle="Contact us to request a demo, discuss customization, or learn how our products can be tailored to your business."
          />
          <DemoRequestButton
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] transition-all duration-200"
          />
        </div>
      </section>
    </div>
  );
}



