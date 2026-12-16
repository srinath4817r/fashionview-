import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';
import { GARMENTS, type GarmentItem, type SessionKey } from '../data/collections';
import { formatINR } from '../utils/currency';

type CatalogFilter = 'all' | 'women' | 'men' | 'kids' | 'kids-girls' | 'kids-boys';

interface CatalogModalProps {
  open: boolean;
  initialSession: SessionKey | 'all';
  darkMode: boolean;
  onClose: () => void;
  onSelectOnRail: (item: GarmentItem) => void;
}

export const CatalogModal: React.FC<CatalogModalProps> = ({
  open,
  initialSession,
  darkMode,
  onClose,
  onSelectOnRail,
}) => {
  const toFilter = (s: SessionKey | 'all'): CatalogFilter =>
    s === 'home' ? 'all' : s;

  const [filterSession, setFilterSession] = useState<CatalogFilter>(toFilter(initialSession));

  useEffect(() => {
    if (open) {
      setFilterSession(toFilter(initialSession));
    }
  }, [open, initialSession]);

  const filtered = useMemo(() => {
    if (filterSession === 'all') return GARMENTS;
    if (filterSession === 'kids-girls' || filterSession === 'kids-boys') {
      return GARMENTS.filter((g) => g.categoryKey === filterSession);
    }
    return GARMENTS.filter((g) => g.session === filterSession);
  }, [filterSession]);

  const sessionTabs: { key: CatalogFilter; label: string }[] = [
    { key: 'all', label: `All (${GARMENTS.length})` },
    { key: 'women', label: `Women (${GARMENTS.filter((g) => g.session === 'women').length})` },
    { key: 'men', label: `Men (${GARMENTS.filter((g) => g.session === 'men').length})` },
    { key: 'kids', label: `All Kids (${GARMENTS.filter((g) => g.session === 'kids').length})` },
    { key: 'kids-girls', label: `Girls (${GARMENTS.filter((g) => g.categoryKey === 'kids-girls').length})` },
    { key: 'kids-boys', label: `Boys (${GARMENTS.filter((g) => g.categoryKey === 'kids-boys').length})` },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
              darkMode
                ? 'bg-[#1F2127] border-white/12 text-zinc-100'
                : 'bg-[#F5F5F3] border-black/10 text-[#111111]'
            }`}
          >
            <div
              className={`flex items-center justify-between px-5 sm:px-7 py-4 border-b ${
                darkMode ? 'border-white/10' : 'border-black/8'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  FashionView Archive
                </span>
                <h3 className="text-lg sm:text-xl font-medium tracking-tight">
                  Lookbook Catalog ({filtered.length} pieces)
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  darkMode
                    ? 'bg-zinc-800 border-white/15 text-zinc-200 hover:bg-zinc-700'
                    : 'bg-white/80 hover:bg-white border-black/10 text-neutral-800'
                }`}
                aria-label="Close catalog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className={`px-5 sm:px-7 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar border-b ${
                darkMode ? 'border-white/8' : 'border-black/6'
              }`}
            >
              {sessionTabs.map((tab) => {
                const active = filterSession === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterSession(tab.key)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      active
                        ? darkMode
                          ? 'bg-white text-[#111111]'
                          : 'bg-[#111111] text-[#F5F5F3]'
                        : darkMode
                        ? 'bg-zinc-800 text-zinc-300 border border-white/10 hover:text-white'
                        : 'bg-white/75 text-neutral-600 hover:text-[#111111] border border-black/8'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-5 sm:p-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectOnRail(item);
                    onClose();
                  }}
                  className={`group text-left rounded-xl border p-3.5 flex flex-col transition hover:shadow-md cursor-pointer ${
                    darkMode
                      ? 'bg-zinc-800/70 hover:bg-zinc-800 border-white/10'
                      : 'bg-white/70 hover:bg-white border-black/8'
                  }`}
                >
                  <div
                    className={`relative w-full aspect-[3/4] mb-3 rounded-lg overflow-hidden flex items-center justify-center p-3 ${
                      darkMode ? 'bg-[#2A2D35]' : 'bg-[#F8F8F6]'
                    }`}
                  >
                    <img
                      src={item.previewFront}
                      alt={item.name}
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium leading-snug">{item.name}</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{item.category}</p>
                    </div>
                    <span className="text-xs font-medium shrink-0">{formatINR(item.price)}</span>
                  </div>
                  <div
                    className={`mt-2.5 pt-2 border-t flex items-center justify-between text-[11px] transition ${
                      darkMode
                        ? 'border-white/10 text-zinc-400 group-hover:text-white'
                        : 'border-black/6 text-neutral-500 group-hover:text-[#111111]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Preview 360°
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
