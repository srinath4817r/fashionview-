import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, RotateCcw, RotateCw } from 'lucide-react';
import type { GarmentItem } from '../data/collections';
import type { GarmentAngle } from './ClothingRail';
import { ColorFillGarment } from './ColorFillGarment';
import { formatINR } from '../utils/currency';

interface ProductPreviewModalProps {
  item: GarmentItem | null;
  itemIndex: number;
  totalCount: number;
  bagCount: number;
  bagBounceKey: number;
  darkMode: boolean;
  onClose: () => void;
  onAddToBag: (
    item: GarmentItem,
    size: string,
    colorName: string,
    sourceRect: DOMRect | null,
    targetRect: DOMRect | null,
    imgSrc: string
  ) => void;
  onOpenBag: () => void;
}

const SIZE_SCALE_MAP: Record<string, number> = {
  '2Y': 0.92,
  '4Y': 0.95,
  '6Y': 0.98,
  '8Y': 1.01,
  '10Y': 1.04,
  '12Y': 1.07,
  XS: 0.95,
  S: 0.99,
  M: 1.03,
  L: 1.07,
  XL: 1.11,
  XXL: 1.15,
};

const ANGLE_ORDER: GarmentAngle[] = ['front', 'side', 'back'];

export const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  item,
  itemIndex,
  totalCount,
  bagCount,
  bagBounceKey,
  darkMode,
  onClose,
  onAddToBag,
  onOpenBag,
}) => {
  const [angle, setAngle] = useState<GarmentAngle>('front');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Continuous pointer drag-to-rotate state
  const [dragYaw, setDragYaw] = useState(0);
  const dragStartRef = useRef<{ x: number; active: boolean }>({ x: 0, active: false });

  const imageRef = useRef<HTMLImageElement>(null);
  const modalBagRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (item) {
      setAngle('front');
      setSelectedColorIdx(0);
      setSelectedSize(item.sizes[0] ?? 'M');
      setAddedFeedback(false);
      setDragYaw(0);
    }
  }, [item?.id]);

  if (!item) return null;

  const activeColor = item.colors[selectedColorIdx] ?? {
    name: item.colorName,
    hex: item.swatchHex,
    previewFront: item.previewFront,
    previewSide: item.previewSide,
    previewBack: item.previewBack,
  };

  const activeImageSrc =
    angle === 'front'
      ? activeColor.previewFront
      : angle === 'side'
      ? activeColor.previewSide
      : activeColor.previewBack;

  const sizeScale = SIZE_SCALE_MAP[selectedSize] ?? 1.0;

  const stepAngle = (dir: -1 | 1) => {
    const idx = ANGLE_ORDER.indexOf(angle);
    const next = (idx + dir + ANGLE_ORDER.length) % ANGLE_ORDER.length;
    setAngle(ANGLE_ORDER[next]);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, active: true };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current.active) return;
    const dx = e.clientX - dragStartRef.current.x;
    // Live 3D tilt while dragging; cross ±58px threshold advances angle smoothly
    setDragYaw(Math.max(-42, Math.min(42, dx * 0.65)));
    if (dx > 58) {
      stepAngle(1);
      dragStartRef.current.x = e.clientX;
      setDragYaw(0);
    } else if (dx < -58) {
      stepAngle(-1);
      dragStartRef.current.x = e.clientX;
      setDragYaw(0);
    }
  };

  const handlePointerUp = () => {
    dragStartRef.current.active = false;
    setDragYaw(0);
  };

  const handleAddClick = () => {
    const srcRect = imageRef.current?.getBoundingClientRect() ?? null;
    const dstRect = modalBagRef.current?.getBoundingClientRect() ?? null;
    onAddToBag(item, selectedSize, activeColor.name, srcRect, dstRect, activeImageSrc);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1100);
  };

  const formattedIndex = `${String(itemIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={`preview-modal-${item.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className={`fixed inset-0 z-50 flex flex-col overflow-y-auto no-scrollbar ${
            darkMode
              ? 'bg-[#1F2127] text-zinc-100'
              : 'bg-white text-[#111111]'
          }`}
        >
          {/* Top Bar */}
          <div className="w-full px-5 sm:px-10 pt-5 pb-2 flex items-center justify-between shrink-0">
            <span className="font-serif italic text-xl tracking-[-0.02em]">
              FashionView
            </span>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <motion.button
                ref={modalBagRef}
                key={`modal-bag-${bagBounceKey}`}
                animate={bagBounceKey > 0 ? { scale: [1, 1.24, 0.94, 1] } : { scale: 1 }}
                transition={{ duration: 0.36 }}
                type="button"
                onClick={onOpenBag}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                  darkMode
                    ? 'border-white/20 bg-zinc-800 hover:bg-zinc-700 text-zinc-100'
                    : 'border-black/15 bg-white hover:bg-neutral-50 text-[#111111]'
                }`}
                aria-label="Open bag"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag</span>
                {bagCount > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-[10px] font-semibold ${
                      darkMode ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white'
                    }`}
                  >
                    {bagCount}
                  </span>
                )}
              </motion.button>

              <button
                type="button"
                onClick={onClose}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 border text-xs font-medium transition cursor-pointer ${
                  darkMode
                    ? 'border-white/50 bg-zinc-800 hover:bg-zinc-700 text-white'
                    : 'border-[#111111] bg-white hover:bg-neutral-100 text-[#111111]'
                }`}
                aria-label="Close preview"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Full-Screen Card Content (Zero Glare) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-10 py-4 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
          >
            {/* Left: Interactive Drag-to-Rotate 360° & Color-Fill Hanger-Free Garment */}
            <div className="md:col-span-7 flex flex-col items-center justify-center">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full flex items-center justify-center min-h-[330px] sm:min-h-[450px] md:min-h-[510px] touch-pan-y"
                style={{ perspective: 1400 }}
              >
                <ColorFillGarment
                  itemId={item.id}
                  src={activeImageSrc}
                  alt={`${item.name} ${activeColor.name} ${angle} view`}
                  angle={angle}
                  swatchHex={activeColor.hex}
                  sizeScale={sizeScale}
                  dragYaw={dragYaw}
                  imageRef={imageRef}
                />
              </div>

              {/* 360° Interactive Rotate Controls */}
              <div className="mt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => stepAngle(-1)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border text-[11px] font-medium transition cursor-pointer ${
                    darkMode
                      ? 'border-white/15 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200'
                      : 'border-black/12 bg-neutral-50 hover:bg-neutral-100 text-neutral-700'
                  }`}
                  aria-label="Rotate garment left"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Turn Left</span>
                </button>
                <span className="text-[11px] text-neutral-400 tracking-wide">
                  Drag cloth to rotate
                </span>
                <button
                  type="button"
                  onClick={() => stepAngle(1)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border text-[11px] font-medium transition cursor-pointer ${
                    darkMode
                      ? 'border-white/15 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200'
                      : 'border-black/12 bg-neutral-50 hover:bg-neutral-100 text-neutral-700'
                  }`}
                  aria-label="Rotate garment right"
                >
                  <span>Turn Right</span>
                  <RotateCw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Right: Spec, Color-Fill Swatches, 3-Angle Tabs, Enlarging Size & Add to Bag */}
            <div className="md:col-span-5 flex flex-col items-start text-left max-w-md w-full mx-auto md:mx-0 pb-6 md:pb-0">
              <span className="text-[11px] tracking-[0.18em] text-neutral-400 font-medium">
                {formattedIndex}
              </span>

              <h2 className="mt-1.5 text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
                {item.name}
              </h2>

              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="text-base sm:text-lg font-normal">
                  {formatINR(item.price, true)}
                </span>
                {item.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatINR(item.originalPrice, true)}
                  </span>
                )}
              </div>

              {/* 3-Angle Tabs: Front | Side | Back */}
              <div
                className={`mt-5 flex items-center gap-6 border-b w-full ${
                  darkMode ? 'border-white/15' : 'border-black/10'
                }`}
              >
                {ANGLE_ORDER.map((tab) => {
                  const active = angle === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setAngle(tab)}
                      className={`pb-2 text-xs sm:text-[13px] capitalize tracking-wide transition relative cursor-pointer ${
                        active
                          ? darkMode
                            ? 'text-white font-medium'
                            : 'text-[#111111] font-medium'
                          : 'text-neutral-400 hover:text-neutral-500'
                      }`}
                    >
                      {tab}
                      {active && (
                        <motion.span
                          layoutId="preview-angle-underline"
                          className={`absolute left-0 right-0 -bottom-px h-[2px] ${
                            darkMode ? 'bg-white' : 'bg-[#111111]'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Animated Color-Fill Swatches */}
              {item.colors.length > 0 && (
                <div className="mt-5 w-full">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-neutral-400 font-medium">
                      Color
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      {activeColor.name}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    {item.colors.map((c, idx) => {
                      const active = idx === selectedColorIdx;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColorIdx(idx)}
                          className={`relative w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                            active
                              ? darkMode
                                ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1F2127] scale-110'
                                : 'ring-2 ring-[#111111] ring-offset-2 ring-offset-white scale-110'
                              : 'border border-black/15 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                          aria-label={`Select color ${c.name}`}
                          title={c.name}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selector (enlarges smoothly on select) */}
              <div className="mt-5 w-full">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-neutral-400 font-medium">
                    Size
                  </span>
                  <span className="text-[11px] text-neutral-400">
                    Selected: {selectedSize}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  {item.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <motion.button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        animate={{ scale: active ? 1.14 : 1 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        className={`min-w-[40px] h-10 px-2 rounded-full text-xs font-medium flex items-center justify-center border transition cursor-pointer ${
                          active
                            ? darkMode
                              ? 'bg-white text-[#111111] border-white shadow-sm'
                              : 'bg-[#111111] text-white border-[#111111] shadow-sm'
                            : darkMode
                            ? 'bg-zinc-800 text-zinc-200 border-white/15 hover:border-white/40'
                            : 'bg-white text-[#111111] border-black/15 hover:border-black/40'
                        }`}
                      >
                        {size}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Add to Bag Pill Button */}
              <button
                type="button"
                onClick={handleAddClick}
                className={`mt-6 w-full py-3.5 rounded-full text-sm font-medium transition active:scale-[0.99] cursor-pointer ${
                  darkMode
                    ? 'bg-white text-[#111111] hover:bg-zinc-200'
                    : 'bg-[#111111] text-white hover:bg-neutral-800'
                }`}
              >
                {addedFeedback ? 'Added to Bag' : 'Add to Bag'}
              </button>

              <div
                className={`mt-5 pt-4 border-t w-full flex items-center justify-between text-xs text-neutral-400 gap-4 ${
                  darkMode ? 'border-white/10' : 'border-black/8'
                }`}
              >
                <span>{item.fabric}</span>
                <span className={darkMode ? 'text-zinc-200 font-medium' : 'text-[#111111] font-medium'}>
                  {item.category}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
