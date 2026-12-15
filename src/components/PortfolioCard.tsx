import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, MessageCircle } from 'lucide-react';
import { Project } from '../types';

interface PortfolioCardProps {
  project: Project;
  onOpenQuote: () => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, onOpenQuote }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col rounded-3xl bg-[#0f1319]/60 border border-white/5 overflow-hidden shadow-xl hover:border-white/10 transition-all duration-300 h-full"
    >
      {/* Visual Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-primary">
        {/* Color Overlay Accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-transparent opacity-80 z-10" />
        
        {/* The Project Image */}
        <img
          src={project.imageUrl}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Floating Category Tag */}
        <span className="absolute top-4 left-4 z-20 text-[10px] font-bold text-white bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5">
          <Layers size={10} className="text-[#00befc]" />
          {project.category}
        </span>
      </div>

      {/* Description Panel */}
      <div className="p-6 flex flex-col justify-between flex-grow z-20">
        <div>
          <h4 className="text-xl font-bold text-white mb-2 group-hover:text-[#00befc] transition-colors">
            {project.title}
          </h4>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 sm:grid-cols-2">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/25 bg-[#38bdf8]/[0.08] px-4 py-3 text-xs font-bold text-[#8bdcff] transition hover:border-[#38bdf8]/50 hover:bg-[#38bdf8]/[0.14]"
            >
              Ver demonstração <ArrowUpRight size={14} />
            </a>
          )}
          <button
            onClick={onOpenQuote}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-bold text-gray-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            Quero um projeto assim <MessageCircle size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
