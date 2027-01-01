"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { GLOBE_CONFIG, getGlobeFrameUrl } from "@/lib/site";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function drawGlobeFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  offsetY: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const viewRatio = width / height;

  let drawW: number;
  let drawH: number;

  if (viewRatio > imgRatio) {
    drawH = height * 0.62;
    drawW = drawH * imgRatio;
    if (drawW < width * 0.45) {
      drawW = width * 0.45;
      drawH = drawW / imgRatio;
    }
  } else {
    drawW = width * 0.78;
    drawH = drawW / imgRatio;
    if (drawH > height * 0.50) {
      drawH = height * 0.50;
      drawW = drawH * imgRatio;
    }
  }

  drawW *= scale;
  drawH *= scale;

  const dx = (width - drawW) / 2;
  const dy = (height - drawH) / 2 + height * offsetY;

  ctx.drawImage(img, dx, dy, drawW, drawH);

  // Feather drawn image bounds to transparent for seamless stage blending
  ctx.save();
  ctx.globalCompositeOperation = "destination-in";
  ctx.translate(dx + drawW * 0.5, dy + drawH * 0.5);
  ctx.scale(Math.max(1, drawW * 0.5), Math.max(1, drawH * 0.5));
  const maskGrad = ctx.createRadialGradient(0, 0, 0.42, 0, 0, 0.96);
  maskGrad.addColorStop(0, "rgba(0,0,0,1)");
  maskGrad.addColorStop(0.68, "rgba(0,0,0,0.82)");
  maskGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = maskGrad;
  ctx.fillRect(-1.1, -1.1, 2.2, 2.2);
  ctx.restore();
}

function getNearestLoadedFrame(
  frames: (HTMLImageElement | null)[],
  targetIdx: number
): HTMLImageElement | null {
  if (frames[targetIdx]?.complete && frames[targetIdx]!.naturalWidth > 0) {
    return frames[targetIdx];
  }
  for (let offset = 1; offset < frames.length; offset++) {
    const lo = targetIdx - offset;
    if (lo >= 0) {
      const img = frames[lo];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
    const hi = targetIdx + offset;
    if (hi < frames.length) {
      const img = frames[hi];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
  }
  return null;
}

const GLOBE_BEATS = [
  {
    eyebrow: "01 · Service Area",
    title: "Digital services for local and international businesses.",
    body: "Xyron serves businesses in Sri Lanka and internationally across software, design, automation, security, and IT.",
  },
  {
    eyebrow: "02 · Cloud & Delivery",
    title: "Technology that can reach distributed users.",
    body: "Cloud environments, edge delivery, integrations, and connected business systems are part of Xyron's published capabilities.",
  },
  {
    eyebrow: "03 · Collaboration",
    title: "Project relationships start with clear scope.",
    body: "Xyron does not currently publish a list of named collaborators or network members. Partnership details can be discussed directly.",
  },
] as const;

export default function GlobeScrollytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // 3 narrative beats across [0, 1]
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.06, 0.28, 0.36], [0, 1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.06, 0.28, 0.36], [18, 0, 0, -16]);

  const beat2Opacity = useTransform(scrollYProgress, [0.32, 0.4, 0.62, 0.7], [0, 1, 1, 0]);
  const beat2Y = useTransform(scrollYProgress, [0.32, 0.4, 0.62, 0.7], [18, 0, 0, -16]);

  const beat3Opacity = useTransform(scrollYProgress, [0.66, 0.74, 0.94, 1], [0, 1, 1, 0.95]);
  const beat3Y = useTransform(scrollYProgress, [0.66, 0.74, 0.94, 1], [18, 0, 0, 0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    if (next !== activeBeat) setActiveBeat(next);
  });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const totalFrames = GLOBE_CONFIG.totalFrames;
    const frames: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null);

    let viewW = 0;
    let viewH = 0;
    let isMobile = window.innerWidth < 768;
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = 0;
    let isVisible = false;
    let lastRenderedKey = "";
    let lastProgressStr = "";
    let destroyed = false;
    let startedPreload = false;

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      isMobile = window.innerWidth < 768;
      const maxDpr = isMobile ? 1.25 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      viewW = rect.width;
      viewH = rect.height;
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastRenderedKey = "";
    };

    const renderFrame = () => {
      if (viewW === 0 || viewH === 0) return;

      const targetFrameIdx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(currentProgress * (totalFrames - 1)))
      );
      const frameImg = getNearestLoadedFrame(frames, targetFrameIdx);

      if (progressBarRef.current) {
        const progStr = currentProgress.toFixed(3);
        if (progStr !== lastProgressStr) {
          progressBarRef.current.style.transform = `scaleX(${progStr})`;
          lastProgressStr = progStr;
        }
      }

      const scale = lerp(0.92, 1.0, Math.sin(currentProgress * Math.PI));
      const offsetY = isMobile ? -0.08 : -0.02;
      const renderKey = `${frameImg?.src ?? "none"}_${scale.toFixed(3)}_${viewW}x${viewH}`;

      if (frameImg && renderKey !== lastRenderedKey) {
        ctx.clearRect(0, 0, viewW, viewH);
        drawGlobeFrame(ctx, frameImg, viewW, viewH, scale, offsetY);
        lastRenderedKey = renderKey;
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * 0.14;
        renderFrame();
        if (isVisible) rafId = window.requestAnimationFrame(tick);
      } else if (currentProgress !== targetProgress) {
        currentProgress = targetProgress;
        renderFrame();
      }
    };

    const scheduleTick = () => {
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const loadFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (destroyed || frames[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getGlobeFrameUrl(index + 1);
        img.onload = () => {
          if (destroyed) return;
          frames[index] = img;
          if (index === 0) {
            setFirstFrameReady(true);
            lastRenderedKey = "";
            renderFrame();
          }
          if (typeof img.decode === "function") {
            img.decode().then(() => resolve(), () => resolve());
          } else {
            resolve();
          }
        };
        img.onerror = () => resolve();
      });

    const preloadRemaining = async () => {
      if (startedPreload) return;
      startedPreload = true;
      await loadFrame(0);
      const batchSize = isMobile ? 4 : 6;
      for (let start = 1; start < totalFrames; start += batchSize) {
        if (destroyed) break;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(totalFrames, start + batchSize); i++) {
          batch.push(loadFrame(i));
        }
        await Promise.all(batch);
        renderFrame();
      }
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      targetProgress = raw;
      scheduleTick();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            preloadRemaining();
            onScroll();
            renderFrame();
          }
        }
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(section);

    updateCanvasSize();
    loadFrame(0);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCanvasSize, { passive: true });

    return () => {
      destroyed = true;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCanvasSize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <section
        id="network"
        aria-label="Xyron international service area"
        className="relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-xl text-center">
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
              International Service Area
            </p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Serving businesses across borders.
            </h2>
          </div>

          <div className="mx-auto my-10 max-w-sm sm:max-w-md">
            <img
              src={GLOBE_CONFIG.firstFrame}
              alt="Xyron global network globe"
              className="h-auto w-full canvas-edge-mask mix-blend-lighten"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {GLOBE_BEATS.map((b) => (
              <div key={b.eyebrow} className="surface-card rounded-2xl p-6">
                <p className="font-display text-xs font-medium uppercase tracking-[0.22em] text-[#F5C64F]">
                  {b.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {b.title}
                </h3>
                <p className="body-copy mt-2 text-sm leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="network"
      ref={sectionRef}
      aria-label="Xyron international service area"
      className="relative h-[300vh] w-full border-t border-white/8 bg-[#1B1C1E]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#1B1C1E]">
        {/* Alignment grid + warm glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 radial-warm opacity-75"
        />

        {/* Instant fallback before canvas frame 1 decodes */}
        {!firstFrameReady && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <img
              src={GLOBE_CONFIG.firstFrame}
              alt="Xyron global network globe"
              className="h-[48vh] w-auto max-w-[78vw] object-contain canvas-edge-mask mix-blend-lighten md:h-[60vh] md:max-w-none"
            />
          </div>
        )}

        {/* Scroll-linked globe canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Interactive rotating globe illustrating Xyron's international service area"
          role="img"
          className="absolute inset-0 h-full w-full canvas-edge-mask mix-blend-lighten"
          style={{
            opacity: firstFrameReady ? 1 : 0,
            transition: "opacity 350ms ease",
          }}
        />

        {/* Edge vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1B1C1E]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1B1C1E]/90 via-[#1B1C1E]/40 to-transparent md:h-36"
        />

        {/* Desktop side scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[44%] bg-gradient-to-r from-[#111214]/80 via-[#111214]/35 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] bg-gradient-to-l from-[#111214]/80 via-[#111214]/35 to-transparent md:block"
        />

        {/* Beat 1 (Left) */}
        <motion.div
          style={{ opacity: beat1Opacity, y: beat1Y }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-end px-5 pb-16 sm:px-10 sm:pb-16 md:justify-center md:pb-0 lg:px-16"
        >
          <div className="max-w-md md:max-w-[360px] lg:max-w-[420px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              {GLOBE_BEATS[0].eyebrow}
            </p>
            <h2 className="heading-gradient font-display text-[1.65rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              {GLOBE_BEATS[0].title}
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              {GLOBE_BEATS[0].body}
            </p>
          </div>
        </motion.div>

        {/* Beat 2 (Right) */}
        <motion.div
          style={{ opacity: beat2Opacity, y: beat2Y }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-end px-5 pb-16 sm:px-10 sm:pb-16 md:items-end md:justify-center md:pb-0 md:text-right lg:px-16"
        >
          <div className="max-w-md md:max-w-[360px] lg:max-w-[420px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              {GLOBE_BEATS[1].eyebrow}
            </p>
            <h2 className="heading-gradient font-display text-[1.65rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              {GLOBE_BEATS[1].title}
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              {GLOBE_BEATS[1].body}
            </p>
          </div>
        </motion.div>

        {/* Beat 3 (Left) */}
        <motion.div
          style={{ opacity: beat3Opacity, y: beat3Y }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-end px-5 pb-16 sm:px-10 sm:pb-16 md:justify-center md:pb-0 lg:px-16"
        >
          <div className="max-w-md md:max-w-[360px] lg:max-w-[420px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              {GLOBE_BEATS[2].eyebrow}
            </p>
            <h2 className="heading-gradient font-display text-[1.65rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              {GLOBE_BEATS[2].title}
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              {GLOBE_BEATS[2].body}
            </p>
          </div>
        </motion.div>

        {/* Bottom-right chapter pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 z-10 flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0e0f11]/65 px-3 py-1 font-display text-[10.5px] tracking-[0.18em] text-white/50 backdrop-blur-md sm:right-6 sm:bottom-5 sm:text-[11px] lg:right-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5C64F]" />
          <span>INTERNATIONAL · 0{activeBeat + 1} / 03</span>
        </div>

        {/* Hairline scroll progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/[0.06]"
        >
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-gradient-to-r from-[#C8922E] via-[#F5C64F] to-[#FFE3A0] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
