import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Trash2, X, MapPin } from 'lucide-react';
import type { GarmentItem } from '../data/collections';
import { formatINR } from '../utils/currency';

export interface BagLine {
  item: GarmentItem;
  size: string;
  colorName: string;
  previewSrc: string;
  qty: number;
}

interface BagDrawerProps {
  open: boolean;
  lines: BagLine[];
  darkMode: boolean;
  onClose: () => void;
  onRemove: (id: string, size: string, colorName: string) => void;
  onClear: () => void;
  onProceedToCheckout: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  lines,
  darkMode,
  onClose,
  onRemove,
  onClear,
  onProceedToCheckout,
}) => {
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/35 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md h-full border-l shadow-2xl flex flex-col ${
              darkMode
                ? 'bg-[#1F2127] border-white/12 text-zinc-100'
                : 'bg-[#F5F5F3] border-black/10 text-[#111111]'
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex items-center justify-between ${
                darkMode ? 'border-white/10' : 'border-black/8'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <h3 className="text-base font-medium">
                  Selection Bag ({lines.reduce((s, l) => s + l.qty, 0)})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                  darkMode ? 'hover:bg-white/10' : 'hover:bg-black/5'
                }`}
                aria-label="Close bag"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
              {lines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 py-16">
                  <ShoppingBag className="w-8 h-8 mb-3 opacity-35" />
                  <p className="text-sm font-medium">Your FashionView bag is empty</p>
                  <p className="text-xs mt-1 max-w-xs">
                    Click any garment on the rail to preview 360°, pick a color & size, and add to bag.
                  </p>
                </div>
              ) : (
                lines.map((line) => (
                  <div
                    key={`${line.item.id}-${line.size}-${line.colorName}`}
                    className={`flex items-center gap-4 rounded-xl p-3 border ${
                      darkMode
                        ? 'bg-zinc-800/80 border-white/10'
                        : 'bg-white/80 border-black/8'
                    }`}
                  >
                    <img
                      src={line.previewSrc}
                      alt={line.item.name}
                      className={`w-16 h-20 object-contain rounded-lg p-1 ${
                        darkMode ? 'bg-[#2A2D35]' : 'bg-[#F7F7F5]'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{line.item.name}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        {line.colorName} · Size {line.size} · Qty {line.qty}
                      </p>
                      <p className="text-xs font-medium mt-1">
                        {formatINR(line.item.price * line.qty)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(line.item.id, line.size, line.colorName)}
                      className="p-2 text-neutral-400 hover:text-red-500 transition cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {lines.length > 0 && (
              <div
                className={`p-6 border-t space-y-3 ${
                  darkMode ? 'border-white/10 bg-zinc-900/60' : 'border-black/8 bg-white/70'
                }`}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-400">Subtotal (excl. GST & Delivery)</span>
                  <span className="font-semibold">{formatINR(subtotal)}</span>
                </div>
                <p className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-red-500" />
                  <span>GST, delivery fee & GPS map pin calculated in checkout</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onClear()}
                    className={`px-4 py-2.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                      darkMode
                        ? 'border-white/15 hover:bg-zinc-800 text-zinc-300'
                        : 'border-black/12 hover:bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onProceedToCheckout();
                    }}
                    className={`flex-1 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${
                      darkMode
                        ? 'bg-white text-[#111111] hover:bg-zinc-200'
                        : 'bg-[#111111] text-[#F5F5F3] hover:bg-neutral-800'
                    }`}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
