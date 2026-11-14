import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { projects, categories } from '../data/projects';
import type { ProjectCategory } from '../data/projects';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#12C8E8]/8 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#12C8E8] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Our Portfolio
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Projects That{' '}
            <span className="bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A8B2C5] text-lg max-w-2xl mx-auto"
          >
            A showcase of digital solutions we've designed and developed across various industries.
          </motion.p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 bg-[#10172E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#087BFF] to-[#12C8E8] text-white shadow-lg shadow-blue-500/20'
                    : 'bg-white/8 text-[#A8B2C5] hover:bg-white/15 hover:text-white border border-white/8'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#A8B2C5]">
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* Add real projects note */}
      <section className="py-12 bg-[#0D1627] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#A8B2C5] text-sm">
            Projects labeled <span className="text-white font-medium">"Demo Project"</span> are illustrative examples. Real client projects will be featured here as they are completed.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0D1B3E] to-[#10172E]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionHeading
            title="Ready to Be Our Next Success Story?"
            subtitle="Let's work together to build something remarkable for your business."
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
