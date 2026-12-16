import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CollectionMeta, GarmentItem } from '../data/collections';
import { formatINR } from '../utils/currency';

interface CollectionInfoSlotProps {
  collection: CollectionMeta;
  hoveredItem: GarmentItem | null;
  darkMode: boolean;
  onOpenCatalog: () => void;
}

export const CollectionInfoSlot: React.FC<CollectionInfoSlotProps> = ({
  collection,
  hoveredItem,
  darkMode,
  onOpenCatalog,
}) => {
  const activeItem = hoveredItem;

  return (
    <div className="relative z-30 w-full max-w-2xl mx-auto px-4 pt-2 sm:pt-3 pb-4 text-center min-h-[104px] flex flex-col items-center justify-start">
      <AnimatePresence mode="wait">
        {activeItem ? (
          <motion.div
            key={`hover-${activeItem.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-2.5"
          >
            <div className="flex flex-wrap items-baseline justify-center gap-x-2.5">
              {activeItem.homeBadge && (
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    activeItem.homeBadge.tone === 'offer' || activeItem.homeBadge.tone === 'lowest'
                      ? 'bg-red-600 text-white'
                      : 'bg-amber-500/20 text-amber-500 border border-amber-500/30'
                  }`}
                >
                  {activeItem.homeBadge.text}
                </span>
              )}
              <h2
                className={`text-lg sm:text-xl font-medium tracking-[-0.01em] ${
                  darkMode ? 'text-zinc-100' : 'text-[#111111]'
                }`}
              >
                {activeItem.name}
              </h2>
              <span
                className={`text-sm sm:text-base font-semibold ${
                  darkMode ? 'text-zinc-200' : 'text-[#111111]'
                }`}
              >
                {formatINR(activeItem.price)}
              </span>
              {activeItem.originalPrice && (
                <span className="text-xs text-neutral-400 line-through">
                  {formatINR(activeItem.originalPrice)}
                </span>
              )}
            </div>
            <p
              className={`text-xs tracking-wide ${
                darkMode ? 'text-zinc-400' : 'text-neutral-500'
              }`}
            >
              {activeItem.fabric} · Click to preview 360° & colors
            </p>
            <button
              type="button"
              onClick={onOpenCatalog}
              className={`mt-1 inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition cursor-pointer ${
                darkMode
                  ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border-white/12'
                  : 'bg-[#EAE9E5] hover:bg-[#E1DFDA] text-[#111111] border-black/10'
              }`}
            >
              <span>{collection.ctaLabel}</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`idle-${collection.key}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <p
              className={`text-sm sm:text-[15px] font-normal tracking-[-0.005em] max-w-lg ${
                darkMode ? 'text-zinc-300' : 'text-neutral-700'
              }`}
            >
              {collection.tagline}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onOpenCatalog}
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition active:scale-[0.98] cursor-pointer ${
                  darkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border-white/12'
                    : 'bg-[#EAE9E5] hover:bg-[#DFDDD7] text-[#111111] border-black/12 shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                }`}
              >
                <span>{collection.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
