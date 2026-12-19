import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { BRAND } from '../data/siteData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Connect with JAGATI Foundation on WhatsApp"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className="fixed bottom-5 right-5 z-30 [transform:translateZ(0)] group flex items-center gap-2.5 border border-obsidian bg-emerald px-3.5 py-2.5 text-white shadow-lg transition-colors hover:bg-saffron hover:border-saffron"
    >
      <MessageSquare className="h-4 w-4" />
      <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] font-medium">
        WhatsApp
      </span>
    </motion.a>
  );
};
