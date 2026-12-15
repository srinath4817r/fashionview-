import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GarmentAngle } from './ClothingRail';

interface ColorFillGarmentProps {
  itemId: string;
  src: string;
  alt: string;
  angle: GarmentAngle;
  swatchHex: string;
  sizeScale: number;
  dragYaw: number;
  imageRef: React.RefObject<HTMLImageElement | null>;
}

/**
 * Renders a garment with continuous 3D drag-rotation AND a sweeping liquid color-fill wave
 * triggered STRICTLY when changing Color swatches (never on Front/Side/Back view flips).
 */
export const ColorFillGarment: React.FC<ColorFillGarmentProps> = ({
  itemId,
  src,
  alt,
  angle,
  swatchHex,
  sizeScale,
  dragYaw,
  imageRef,
}) => {
  const prevSrcRef = useRef<string>(src);
  const prevItemRef = useRef<string>(itemId);
  const prevColorRef = useRef<string>(swatchHex);
  const [fillTransition, setFillTransition] = useState<{
    fromSrc: string;
    toSrc: string;
    accentHex: string;
    key: number;
  } | null>(null);

  useEffect(() => {
    const itemChanged = prevItemRef.current !== itemId;
    const colorChanged = prevColorRef.current !== swatchHex;
    const oldSrc = prevSrcRef.current;

    prevItemRef.current = itemId;
    prevColorRef.current = swatchHex;
    prevSrcRef.current = src;

    if (itemChanged) {
      setFillTransition(null);
      return;
    }

    if (colorChanged && oldSrc !== src) {
      // Liquid color-fill wave triggers ONLY when user selects a different Color swatch
      setFillTransition({
        fromSrc: oldSrc,
        toSrc: src,
        accentHex: swatchHex,
        key: Date.now(),
      });
      const timer = window.setTimeout(() => {
        setFillTransition(null);
      }, 720);
      return () => window.clearTimeout(timer);
    }

    // View angle switches (Front | Side | Back) clear any stale color overlay without liquid replay
    setFillTransition(null);
  }, [itemId, src, swatchHex]);

  return (
    <motion.div
      animate={{ scale: sizeScale, rotateY: dragYaw }}
      transition={{
        scale: { type: 'spring', stiffness: 280, damping: 22 },
        rotateY: { type: 'spring', stiffness: 260, damping: 24 },
      }}
      className="relative w-full max-w-[440px] h-[330px] sm:h-[450px] md:h-[510px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <AnimatePresence mode="wait">
        {fillTransition ? (
          <div
            key={`fill-${fillTransition.key}`}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Previous Color Base */}
            <img
              src={fillTransition.fromSrc}
              alt={alt}
              draggable={false}
              className="max-h-full max-w-full object-contain select-none"
            />

            {/* Liquid Color-Fill Wave Rising Through the Garment Mask */}
            <motion.div
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <img
                ref={imageRef}
                src={fillTransition.toSrc}
                alt={alt}
                draggable={false}
                className="max-h-full max-w-full object-contain select-none"
              />
              {/* Subtle translucent dye-wave rim masked cleanly to the garment silhouette */}
              <motion.div
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.64, ease: 'easeOut' }}
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(180deg, ${fillTransition.accentHex}55 0%, transparent 45%)`,
                  WebkitMaskImage: `url(${fillTransition.toSrc})`,
                  maskImage: `url(${fillTransition.toSrc})`,
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
            </motion.div>
          </div>
        ) : (
          <motion.img
            ref={imageRef}
            key={`${src}-${angle}`}
            src={src}
            alt={alt}
            draggable={false}
            initial={{
              opacity: 0,
              rotateY: angle === 'side' ? -76 : angle === 'back' ? 82 : -62,
              scaleX: 0.62,
              scaleY: 0.96,
            }}
            animate={{
              opacity: 1,
              rotateY: 0,
              scaleX: 1,
              scaleY: 1,
            }}
            exit={{
              opacity: 0,
              rotateY: angle === 'side' ? 76 : -72,
              scaleX: 0.62,
              scaleY: 0.96,
            }}
            transition={{
              duration: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-h-full max-w-full object-contain select-none"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
