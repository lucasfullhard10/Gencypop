import React from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Award,
  Check,
  Gauge,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Workflow,
  type LucideIcon
} from 'lucide-react';
import { Benefit } from '../types';

const BENEFIT_ICONS: Record<string, LucideIcon> = {
  Activity,
  Award,
  Gauge,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Workflow
};

interface BenefitItemProps {
  benefit: Benefit;
  index: number;
}

export const BenefitItem: React.FC<BenefitItemProps> = ({ benefit, index }) => {
  // Safe helper to dynamically retrieve Lucide Icons
  const renderIcon = (iconName: string) => {
    const IconComponent = BENEFIT_ICONS[iconName] ?? Check;
    return <IconComponent className="h-6 w-6 text-[#1687B8]" />;
  };

  // Give a staggering animation delay based on element index
  const delay = (index % 4) * 0.1;

  // Let's alternate linear border highlight coloring
  const getBorderColor = (idx: number) => {
    const modes = [
      'group-hover:border-[#00befc]/50',
      'group-hover:border-[#59d533]/50',
      'group-hover:border-[#fca71a]/50',
      'group-hover:border-[#ea2e3f]/50'
    ];
    return modes[idx % 4];
  };

  const getBgIconColor = (idx: number) => {
    const iconBgs = [
      'bg-[#00befc]/10 text-[#1687B8]',
      'bg-[#59d533]/10 text-[#59d533]',
      'bg-[#fca71a]/10 text-[#fca71a]',
      'bg-[#ea2e3f]/10 text-[#ea2e3f]'
    ];
    return iconBgs[idx % 4];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={`group flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#dce4ec] hover:bg-[#f9fbfd] shadow-sm transition-all duration-300 ${getBorderColor(index)}`}
    >
      {/* Icon Frame */}
      <div className={`p-3 rounded-xl flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${getBgIconColor(index)}`}>
        {renderIcon(benefit.iconName)}
      </div>

      {/* Description */}
      <div>
        <h5 className="text-base font-bold text-[#15263B] mb-1 group-hover:text-[#15263B] transition-colors">
          {benefit.title}
        </h5>
        <p className="text-sm text-[#405367] group-hover:text-[#26384a] leading-relaxed transition-colors">
          {benefit.description}
        </p>
      </div>
    </motion.div>
  );
};
