import React, { useCallback, useEffect, useImperativeHandle, useRef } from 'react';

const TOTAL_FRAMES = 149;
const CONCURRENT_LOADS = 6;

function getFrameUrl(index: number): string {
  const frameNum = String(index + 1).padStart(3, '0');
  return `/homescreen-animation/ezgif-frame-${frameNum}.jpg`;
}

export interface HeroScrollSequenceHandle {
  renderProgress: (progress: number) => void;
}

interface HeroScrollSequenceProps {
  className?: string;
}

/**
 * High-performance HTML5 Canvas sequential frame renderer.
 * Always starts on frame 001 (empty dark studio), progressively preloads all 149 frames,
 * renders smoothly without React re-renders, and preserves exact aspect ratio across screens.
 */
export const HeroScrollSequence = React.forwardRef<
  HeroScrollSequenceHandle,
  HeroScrollSequenceProps
>(({ className = '' }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const loadedMaskRef = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false));

  const targetIndexRef = useRef<number>(0);
  const lastDrawnIndexRef = useRef<number>(-1);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const findNearestLoadedIndex = useCallback((desiredIndex: number): number => {
    const loaded = loadedMaskRef.current;
    if (loaded[desiredIndex]) return desiredIndex;

    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const backward = desiredIndex - offset;
      if (backward >= 0 && loaded[backward]) return backward;
      const forward = desiredIndex + offset;
      if (forward < TOTAL_FRAMES && loaded[forward]) return forward;
    }
    return -1;
  }, []);

  const drawFrameIndex = useCallback(
    (desiredIndex: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const { width, height, dpr } = sizeRef.current;
      if (width <= 0 || height <= 0) return;

      const drawIndex = findNearestLoadedIndex(desiredIndex);
      if (drawIndex === -1) return;
      if (!force && drawIndex === lastDrawnIndexRef.current) return;

      const img = imagesRef.current[drawIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#08090B';
      ctx.fillRect(0, 0, width, height);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      let drawW: number;
      let drawH: number;
      let drawX: number;
      let drawY: number;

      if (canvasRatio > imgRatio) {
        drawW = width;
        drawH = width / imgRatio;
        drawX = 0;
        drawY = (height - drawH) * 0.5;
      } else {
        drawH = height;
        drawW = height * imgRatio;
        const focalX = width < 768 ? 0.58 : 0.5;
        drawX = (width - drawW) * focalX;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      lastDrawnIndexRef.current = drawIndex;
    },
    [findNearestLoadedIndex]
  );

  useImperativeHandle(
    ref,
    () => ({
      renderProgress: (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const nextIndex = Math.round(clamped * (TOTAL_FRAMES - 1));
        targetIndexRef.current = nextIndex;
        drawFrameIndex(nextIndex);
      },
    }),
    [drawFrameIndex]
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        sizeRef.current.width === width &&
        sizeRef.current.height === height &&
        sizeRef.current.dpr === dpr
      ) {
        return;
      }

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      drawFrameIndex(targetIndexRef.current, true);
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [drawFrameIndex]);

  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(TOTAL_FRAMES).fill(null);
    loadedMaskRef.current = new Array(TOTAL_FRAMES).fill(false);
    lastDrawnIndexRef.current = -1;

    const loadSingleFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[index] = img;
          loadedMaskRef.current[index] = true;

          const target = targetIndexRef.current;
          const last = lastDrawnIndexRef.current;
          if (
            last === -1 ||
            index === target ||
            Math.abs(index - target) < Math.abs(last - target)
          ) {
            drawFrameIndex(target, true);
          }
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
        img.src = getFrameUrl(index);
      });

    const startPreload = async () => {
      await loadSingleFrame(0);
      if (cancelled) return;

      let cursor = 1;
      const worker = async () => {
        while (!cancelled) {
          const idx = cursor++;
          if (idx >= TOTAL_FRAMES) break;
          await loadSingleFrame(idx);
        }
      };

      const workers = Array.from({ length: CONCURRENT_LOADS }, () => worker());
      await Promise.all(workers);
    };

    void startPreload();

    return () => {
      cancelled = true;
      imagesRef.current = [];
      loadedMaskRef.current = [];
      lastDrawnIndexRef.current = -1;
    };
  }, [drawFrameIndex]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#08090B] ${className}`}
      aria-label="Scroll-controlled Kinetix hypercar studio reveal"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
});

HeroScrollSequence.displayName = 'HeroScrollSequence';
