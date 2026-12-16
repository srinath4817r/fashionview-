import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GarmentItem, HookStyleGroup } from '../data/collections';

export type GarmentAngle = 'side' | 'front' | 'back';
export type SpotlightDirection = 'top' | 'bottom';

interface ClothingRailProps {
  items: GarmentItem[];
  collectionKey: string;
  sectionLabel: string;
  hoveredId: string | null;
  spotlightId: string | null;
  spotlightAngle: GarmentAngle;
  darkMode: boolean;
  spotlightDirection: SpotlightDirection;
  showHomeBadges?: boolean;
  onHoverChange: (id: string | null) => void;
  onSpotlightToggle: (id: string) => void;
  onClearSpotlight: () => void;
}

const HOOK_PALETTE: Record<
  HookStyleGroup,
  { light: string; mid: string; dark: string }
> = {
  'evening-dresses': { light: '#E9CFA0', mid: '#B9924E', dark: '#6F501F' },
  'resort-dresses': { light: '#E5E7EB', mid: '#9CA3AF', dark: '#4B5563' },
  streetwear: { light: '#71717A', mid: '#3F3F46', dark: '#18181B' },
  tailoring: { light: '#A1A1AA', mid: '#52525B', dark: '#27272A' },
};

/**
 * Compact metallic eyelet clasp sitting directly on the curved hanging rod (y=14px),
 * allowing the photo's own twin twine cords to emerge organically straight from the rod bar.
 */
const RodEyeletClasp: React.FC<{
  group: HookStyleGroup;
  isActive: boolean;
  darkMode: boolean;
}> = ({ group, isActive, darkMode }) => {
  const pal = HOOK_PALETTE[group];
  const gradId = `clasp-${group}`;

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className="pointer-events-none overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="50%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
      </defs>
      <ellipse
        cx="10"
        cy="14"
        rx={isActive ? 5.2 : 3.6}
        ry="1.7"
        fill={darkMode && isActive ? 'rgba(248, 113, 113, 0.75)' : 'rgba(185, 28, 28, 0.30)'}
      />
      <rect
        x="6.8"
        y="10.2"
        width="6.4"
        height="7"
        rx="2.2"
        fill={`url(#${gradId})`}
        stroke={darkMode ? '#d4d4d8' : pal.dark}
        strokeWidth="0.6"
      />
      <circle cx="10" cy="15.5" r="1.15" fill={pal.dark} />
    </svg>
  );
};

interface RailGarmentSlotProps {
  slotUid: string;
  item: GarmentItem;
  activeView: GarmentAngle;
  isFrontOrBack: boolean;
  isDimmed: boolean;
  isMobile: boolean;
  darkMode: boolean;
  spotlightDirection: SpotlightDirection;
  curveY: number;
  showHomeBadge?: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: (e: React.MouseEvent) => void;
  registerSlotEl: (uid: string, el: HTMLDivElement | null) => void;
}

const SPRING_RAIL = {
  type: 'spring' as const,
  stiffness: 250,
  damping: 26,
  mass: 0.9,
};

const RailGarmentSlot: React.FC<RailGarmentSlotProps> = ({
  slotUid,
  item,
  activeView,
  isFrontOrBack,
  isDimmed,
  isMobile,
  darkMode,
  spotlightDirection,
  curveY,
  showHomeBadge = false,
  onMouseEnter,
  onMouseLeave,
  onClick,
  registerSlotEl,
}) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rz: 0, ry: 0 });

  useEffect(() => {
    registerSlotEl(slotUid, slotRef.current);
    return () => registerSlotEl(slotUid, null);
  }, [slotUid, registerSlotEl]);

  const widthFactor = item.frontWidthFactor ?? 1;
  const restWidth = isMobile ? 96 : 114;
  const expandedWidth = isMobile
    ? Math.round(190 * widthFactor)
    : Math.round(226 * widthFactor);

  const targetWidth = isFrontOrBack ? expandedWidth : restWidth;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || !isFrontOrBack || !slotRef.current) return;
    const rect = slotRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    setTilt({
      rz: -nx * 2.4,
      ry: nx * 8,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rz: 0, ry: 0 });
    onMouseLeave();
  };

  const targetScale = isFrontOrBack ? 1.03 : isDimmed ? 0.95 : 1;

  return (
    <motion.div
      ref={slotRef}
      data-slot-uid={slotUid}
      data-garment-id={item.id}
      animate={{
        opacity: isDimmed ? 0.35 : 1,
        width: targetWidth,
        rotateZ: tilt.rz,
      }}
      transition={{
        width: SPRING_RAIL,
        opacity: { duration: 0.25 },
        rotateZ: { type: 'spring', stiffness: 220, damping: 18 },
      }}
      onMouseEnter={isMobile ? undefined : onMouseEnter}
      onMouseLeave={isMobile ? undefined : handlePointerLeave}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      style={{
        originX: 0.5,
        originY: 0,
        transformOrigin: '50% 14px',
        perspective: 1200,
        marginTop: curveY,
        zIndex: isFrontOrBack ? 35 : 20,
      }}
      className={`relative shrink-0 cursor-pointer select-none ${
        isMobile ? 'h-[345px]' : 'h-[375px] lg:h-[405px] xl:h-[435px]'
      }`}
      role="button"
      tabIndex={0}
      aria-label={`${item.name} — ₹${item.price}. Scroll to browse, click to preview 360°`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(e as unknown as React.MouseEvent);
        }
      }}
    >
      {/* DARK MODE SPOTLIGHT CONE: Anchored strictly AT the rod (top=14px) or Floor Uplight (bottom=0) */}
      <AnimatePresence>
        {darkMode && isFrontOrBack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[165%] z-0"
            style={
              spotlightDirection === 'top'
                ? {
                    top: '14px',
                    bottom: '-18px',
                    clipPath: 'polygon(47% 0%, 53% 0%, 98% 100%, 2% 100%)',
                    background:
                      'linear-gradient(180deg, rgba(254, 215, 215, 0.46) 0%, rgba(255, 248, 240, 0.22) 38%, rgba(255, 255, 255, 0.05) 84%, rgba(255, 255, 255, 0) 100%)',
                  }
                : {
                    top: '20px',
                    bottom: '-12px',
                    clipPath: 'polygon(12% 0%, 88% 0%, 62% 100%, 38% 100%)',
                    background:
                      'linear-gradient(0deg, rgba(254, 215, 215, 0.44) 0%, rgba(255, 248, 240, 0.20) 42%, rgba(255, 255, 255, 0.04) 86%, rgba(255, 255, 255, 0) 100%)',
                  }
            }
          />
        )}
      </AnimatePresence>

      {/* Damped pendulum swing wrapper pivoted at rod clasp */}
      <motion.div
        animate={{ rotateZ: isFrontOrBack ? -0.5 : 0 }}
        transition={{
          type: 'spring',
          stiffness: 95,
          damping: 9,
        }}
        style={{ transformOrigin: '50% 14px', transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex flex-col items-center z-10"
      >
        <div className="relative z-30 shrink-0 flex items-start justify-center h-[14px] overflow-visible">
          <RodEyeletClasp
            group={item.hookGroup}
            isActive={isFrontOrBack}
            darkMode={darkMode}
          />
        </div>

        {/* Garment Stage with Suction-Inward Layer Fold Transition (twine starts directly at y=14px rod center) */}
        <motion.div
          animate={{ scale: targetScale }}
          transition={SPRING_RAIL}
          className={`relative w-full flex-1 flex items-start justify-center mt-0 ${
            isFrontOrBack ? 'garment-shadow-active' : 'garment-shadow'
          }`}
          style={{
            originX: 0.5,
            originY: 0,
            transformOrigin: '50% 0px',
            perspective: 1200,
            transformStyle: 'preserve-3d',
            filter: darkMode
              ? isFrontOrBack
                ? 'brightness(1.14) contrast(1.04) drop-shadow(0 0 18px rgba(255,245,235,0.16))'
                : 'brightness(1.06) drop-shadow(0 4px 14px rgba(255,255,255,0.06))'
              : undefined,
          }}
        >
          {/* SIDE PROFILE PHOTO (folds inward when turning) */}
          <motion.img
            src={item.sideImage}
            alt={`${item.name} side view`}
            draggable={false}
            animate={{
              opacity: activeView === 'side' ? 1 : 0,
              rotateY: activeView === 'side' ? 0 : -82,
              scaleX: activeView === 'side' ? 1 : 0.62,
              scaleY: activeView === 'side' ? 1 : 0.96,
            }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '50% 0px', backfaceVisibility: 'hidden' }}
            className="absolute inset-0 w-full h-full object-contain object-top pointer-events-none"
          />

          {/* FRONT FACING PHOTO (sucks/unfolds cleanly into front view) */}
          <motion.img
            src={item.frontImage}
            alt={`${item.name} front view`}
            draggable={false}
            animate={{
              opacity: activeView === 'front' ? 1 : 0,
              rotateY: activeView === 'front' ? tilt.ry : 82,
              scaleX: activeView === 'front' ? 1 : 0.62,
              scaleY: activeView === 'front' ? 1 : 0.96,
            }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '50% 0px', backfaceVisibility: 'hidden' }}
            className="absolute inset-0 w-full h-full object-contain object-top pointer-events-none"
          />

          {/* Boutique Hang-Tag Badges on Home Rail ONLY (Limited / Few Left / Lowest / Offer) */}
          {showHomeBadge && item.homeBadge && (
            <div
              className={`pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 z-40 px-2 py-[3px] rounded-[4px] shadow-md text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.12em] whitespace-nowrap border -rotate-3 ${
                item.homeBadge.tone === 'offer' || item.homeBadge.tone === 'lowest'
                  ? 'bg-gradient-to-r from-[#991B1B] to-[#DC2626] text-white border-red-200/40'
                  : 'bg-[#111111]/92 text-amber-200 border-amber-200/35'
              }`}
            >
              {item.homeBadge.text}
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const ClothingRail: React.FC<ClothingRailProps> = ({
  items,
  collectionKey,
  sectionLabel,
  hoveredId,
  spotlightId,
  spotlightAngle,
  darkMode,
  spotlightDirection,
  showHomeBadges = false,
  onHoverChange,
  onSpotlightToggle,
  onClearSpotlight,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slotElementsRef = useRef<Record<string, HTMLDivElement | null>>({});

  const [isMobile, setIsMobile] = useState(false);
  const [hoveredUid, setHoveredUid] = useState<string | null>(null);
  const [curveOffsets, setCurveOffsets] = useState<Record<string, number>>({});
  const [activeRodPoint, setActiveRodPoint] = useState<{ x: number; y: number } | null>(null);

  // Drag-to-scroll state for desktop mouse rolling
  const dragScrollRef = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const registerSlotEl = useCallback((uid: string, el: HTMLDivElement | null) => {
    slotElementsRef.current[uid] = el;
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Pad short collections (< 6 items) and repeat 3x for seamless infinite horizontal rolling!
  const { singleSpanItems, tripledItems } = useMemo(() => {
    if (!items.length) return { singleSpanItems: [], tripledItems: [] };
    const span: GarmentItem[] = [];
    while (span.length < 6) {
      span.push(...items);
    }
    const tripled: { item: GarmentItem; uid: string }[] = [];
    for (let copy = 0; copy < 3; copy++) {
      span.forEach((item, idx) => {
        tripled.push({ item, uid: `c${copy}-${idx}-${item.id}` });
      });
    }
    return { singleSpanItems: span, tripledItems: tripled };
  }, [items]);

  // Compute Y curve offsets for every slot on screen along the curved rod
  const updateCurveOffsets = useCallback(() => {
    const container = scrollerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const mobile = window.innerWidth < 768;
    const sRect = stage.getBoundingClientRect();
    const sWidth = sRect.width || (mobile ? 375 : 1200);
    const slots = container.querySelectorAll<HTMLElement>('[data-slot-uid]');
    const next: Record<string, number> = {};

    slots.forEach((el) => {
      const uid = el.dataset.slotUid;
      if (!uid) return;
      const r = el.getBoundingClientRect();
      // Skip off-screen elements to save work
      if (r.right < sRect.left - 240 || r.left > sRect.right + 240) return;

      const centerX = r.left - sRect.left + r.width / 2;

      if (mobile) {
        // Match SVG path `M 4,14 Q 187.5,64 371,14` inside viewBox `0 0 375 72`
        const inset = (4 / 375) * sWidth;
        const span = Math.max(1, sWidth - inset * 2);
        const t = Math.max(0, Math.min(1, (centerX - inset) / span));
        const rodY = 14 + 100 * t * (1 - t);
        next[uid] = Math.round((rodY - 14) * 10) / 10;
      } else {
        // Match SVG path `M 4,14 Q 600,46 1196,14` inside viewBox `0 0 1200 56`
        const inset = (4 / 1200) * sWidth;
        const span = Math.max(1, sWidth - inset * 2);
        const t = Math.max(0, Math.min(1, (centerX - inset) / span));
        const rodY = 14 + 64 * t * (1 - t);
        next[uid] = Math.round((rodY - 14) * 10) / 10;
      }
    });

    setCurveOffsets(next);
  }, []);

  // Re-sync curve Y offsets after spring width transitions settle & on container resize
  useEffect(() => {
    const stage = stageRef.current;
    const scroller = scrollerRef.current;
    if (!stage || !scroller || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => requestAnimationFrame(updateCurveOffsets));
    ro.observe(stage);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [updateCurveOffsets]);

  useEffect(() => {
    const timers = [0, 50, 160, 320, 480].map((ms) =>
      window.setTimeout(() => requestAnimationFrame(updateCurveOffsets), ms)
    );
    return () => timers.forEach((t) => clearTimeout(t));
  }, [hoveredUid, spotlightId, tripledItems.length, collectionKey, updateCurveOffsets]);

  // Center scroller onto middle copy on collection change (no flicker!)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const initScroll = () => {
      const oneCopyW = el.scrollWidth / 3;
      if (oneCopyW > 0) {
        el.scrollLeft = oneCopyW;
      }
      updateCurveOffsets();
    };
    initScroll();
    const t1 = window.setTimeout(initScroll, 60);
    const t2 = window.setTimeout(initScroll, 220);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [collectionKey, tripledItems.length, updateCurveOffsets]);

  // Seamless infinite-loop wrap + live curve tracking on scroll
  const handleRailScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const oneCopyW = el.scrollWidth / 3;
    if (oneCopyW > 0) {
      if (el.scrollLeft < oneCopyW * 0.35) {
        el.scrollLeft += oneCopyW;
      } else if (el.scrollLeft > oneCopyW * 1.65) {
        el.scrollLeft -= oneCopyW;
      }
    }
    requestAnimationFrame(updateCurveOffsets);
  }, [updateCurveOffsets]);

  // Convert vertical/horizontal mouse wheel into smooth horizontal rail rolling
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 0) {
      el.scrollLeft += delta;
    }
  };

  // Click-and-drag horizontal rolling on desktop
  const handleRailMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || isMobile) return;
    dragScrollRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleRailMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragScrollRef.current.active) return;
    const dx = e.clientX - dragScrollRef.current.startX;
    if (Math.abs(dx) > 5) dragScrollRef.current.moved = true;
    el.scrollLeft = dragScrollRef.current.scrollLeft - dx;
  };

  const handleRailMouseUp = () => {
    dragScrollRef.current.active = false;
  };

  useEffect(() => {
    window.addEventListener('resize', updateCurveOffsets);
    return () => window.removeEventListener('resize', updateCurveOffsets);
  }, [updateCurveOffsets]);

  // Update sliding red glow along desktop curved rod
  useEffect(() => {
    if (isMobile || !hoveredUid || !stageRef.current) {
      setActiveRodPoint(null);
      return;
    }
    const updatePt = () => {
      const el = slotElementsRef.current[hoveredUid];
      const stage = stageRef.current;
      if (!el || !stage) return;
      const eRect = el.getBoundingClientRect();
      const sRect = stage.getBoundingClientRect();
      const sWidth = sRect.width || 1200;
      const cx = eRect.left - sRect.left + eRect.width / 2;
      const inset = (4 / 1200) * sWidth;
      const t = Math.max(0, Math.min(1, (cx - inset) / Math.max(1, sWidth - inset * 2)));
      const ry = 14 + 64 * t * (1 - t);
      setActiveRodPoint({ x: cx, y: ry });
    };
    updatePt();
    const t = window.setTimeout(updatePt, 180);
    return () => clearTimeout(t);
  }, [isMobile, hoveredUid, hoveredId, curveOffsets]);

  const handleGarmentClick = (e: React.MouseEvent, item: GarmentItem, uid: string) => {
    e.stopPropagation();
    if (dragScrollRef.current.moved) {
      dragScrollRef.current.moved = false;
      return;
    }
    if (isMobile) {
      if (hoveredUid === uid) {
        onSpotlightToggle(item.id);
      } else {
        setHoveredUid(uid);
        onHoverChange(item.id);
      }
      return;
    }
    onSpotlightToggle(item.id);
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-visible"
      onClick={() => {
        if (spotlightId) onClearSpotlight();
      }}
    >
      {/* DESKTOP: Gently bowed U-curve Rod Element */}
      <div
        className="hidden md:block pointer-events-none absolute left-0 right-0 top-0 h-[56px] z-10"
        aria-label={`FashionView ${sectionLabel} curved hanging rod (${singleSpanItems.length} loop span)`}
      >
        <svg
          viewBox="0 0 1200 56"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="desktopRodMetal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={darkMode ? '#a1a1aa' : '#f3f4f6'} />
              <stop offset="35%" stopColor={darkMode ? '#71717a' : '#cfd4dc'} />
              <stop offset="70%" stopColor={darkMode ? '#3f3f46' : '#949ba5'} />
              <stop offset="100%" stopColor={darkMode ? '#18181b' : '#5d6470'} />
            </linearGradient>
            <filter id="desktopRodShadow" x="-2%" y="-20%" width="104%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodOpacity={darkMode ? '0.5' : '0.16'} />
            </filter>
          </defs>
          <path
            d="M 4,14 Q 600,46 1196,14"
            fill="none"
            stroke="url(#desktopRodMetal)"
            strokeWidth="9"
            strokeLinecap="round"
            filter="url(#desktopRodShadow)"
          />
          <path
            d="M 6,14 Q 600,46 1194,14"
            fill="none"
            stroke={darkMode ? 'rgba(220, 38, 38, 0.85)' : 'rgba(185, 28, 28, 0.72)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 6,11.5 Q 600,43.5 1194,11.5"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <rect x="0" y="6" width="9" height="16" rx="2" fill={darkMode ? '#52525b' : '#9ca3af'} />
          <rect x="1191" y="6" width="9" height="16" rx="2" fill={darkMode ? '#52525b' : '#9ca3af'} />
        </svg>

        <AnimatePresence>
          {activeRodPoint && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: 1,
                scale: 1,
                left: activeRodPoint.x - 44,
                top: activeRodPoint.y - 6,
              }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="absolute w-[88px] h-[12px] rounded-full"
              style={{
                background: darkMode
                  ? 'radial-gradient(ellipse at center, rgba(248,113,113,0.95) 0%, rgba(220,38,38,0.4) 55%, rgba(220,38,38,0) 100%)'
                  : 'radial-gradient(ellipse at center, rgba(220,38,38,0.85) 0%, rgba(220,38,38,0) 75%)',
                boxShadow: darkMode ? '0 0 22px rgba(248,113,113,0.75)' : '0 0 12px rgba(220,38,38,0.45)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Red-Theme FashionView + Section Nameplate */}
        <div className="absolute left-3 -top-[14px] inline-flex items-center gap-1.5 px-2.5 py-[3px] rounded-t-md rounded-b-[2px] bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#991B1B] text-white shadow-[0_2px_8px_rgba(153,27,27,0.32)] border border-red-300/35">
          <span className="w-1.5 h-1.5 rounded-full bg-red-200 animate-pulse" />
          <span className="font-serif italic text-[11px] tracking-wide leading-none">
            FashionView
          </span>
          <span className="text-red-200/60 text-[9px]">|</span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-red-50 leading-none">
            {sectionLabel}
          </span>
        </div>
      </div>

      {/* MOBILE: Deeper U-shaped Hanging Rod Element */}
      <div className="md:hidden pointer-events-none absolute left-0 right-0 top-0 h-[72px] z-10">
        <svg
          viewBox="0 0 375 72"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="uRailMetal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={darkMode ? '#a1a1aa' : '#f3f4f6'} />
              <stop offset="32%" stopColor={darkMode ? '#71717a' : '#cfd4dc'} />
              <stop offset="68%" stopColor={darkMode ? '#3f3f46' : '#949ba5'} />
              <stop offset="100%" stopColor={darkMode ? '#18181b' : '#5d6470'} />
            </linearGradient>
            <filter id="uRailShadow" x="-5%" y="-20%" width="110%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodOpacity={darkMode ? '0.45' : '0.16'} />
            </filter>
          </defs>
          <path
            d="M 4,14 Q 187.5,64 371,14"
            fill="none"
            stroke="url(#uRailMetal)"
            strokeWidth="7.5"
            strokeLinecap="round"
            filter="url(#uRailShadow)"
          />
          <path
            d="M 6,14 Q 187.5,64 369,14"
            fill="none"
            stroke={darkMode ? 'rgba(220, 38, 38, 0.85)' : 'rgba(185, 28, 28, 0.72)'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 6,12 Q 187.5,62 369,12"
            fill="none"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <rect x="0" y="6" width="7" height="15" rx="2" fill={darkMode ? '#52525b' : '#9ca3af'} />
          <rect x="368" y="6" width="7" height="15" rx="2" fill={darkMode ? '#52525b' : '#9ca3af'} />
        </svg>

        <div className="absolute left-3 -top-[15px] inline-flex items-center gap-1.5 px-2.5 py-[2px] rounded-t-md rounded-b-[2px] bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#991B1B] text-white shadow-sm border border-red-300/35">
          <span className="font-serif italic text-[10px] leading-none">FashionView</span>
          <span className="text-red-200/60 text-[8px]">|</span>
          <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-red-50 leading-none">
            {sectionLabel}
          </span>
        </div>
      </div>

      {/* Seamless Infinite Horizontal-Scrolling Loop Track (Zero Arrow Buttons!) */}
      <div
        ref={scrollerRef}
        onScroll={handleRailScroll}
        onWheel={handleWheel}
        onMouseDown={handleRailMouseDown}
        onMouseMove={handleRailMouseMove}
        onMouseUp={handleRailMouseUp}
        onMouseLeave={handleRailMouseUp}
        className="relative z-20 w-full flex items-start gap-3 md:gap-4 lg:gap-5 px-8 overflow-x-auto overflow-y-visible pt-0 pb-10 no-scrollbar cursor-grab active:cursor-grabbing"
      >
        {tripledItems.map(({ item, uid }) => {
          const isHovered = hoveredUid === uid;
          const activeView: GarmentAngle =
            spotlightId === item.id ? spotlightAngle : isHovered ? 'front' : 'side';
          const isFrontOrBack = activeView !== 'side';
          const isDimmed = Boolean(spotlightId && spotlightId !== item.id);

          return (
            <RailGarmentSlot
              key={`${collectionKey}-${uid}`}
              slotUid={uid}
              item={item}
              activeView={activeView}
              isFrontOrBack={isFrontOrBack}
              isDimmed={isDimmed}
              isMobile={isMobile}
              darkMode={darkMode}
              spotlightDirection={spotlightDirection}
              curveY={curveOffsets[uid] ?? (isMobile ? 20 : 12)}
              showHomeBadge={showHomeBadges}
              onMouseEnter={() => {
                setHoveredUid(uid);
                onHoverChange(item.id);
              }}
              onMouseLeave={() => {
                if (hoveredUid === uid) {
                  setHoveredUid(null);
                  onHoverChange(null);
                }
              }}
              onClick={(e) => handleGarmentClick(e, item, uid)}
              registerSlotEl={registerSlotEl}
            />
          );
        })}
      </div>
    </div>
  );
};
