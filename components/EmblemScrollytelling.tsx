"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  getSequenceFrameUrl,
  SEQUENCE_CONFIG,
  WHATSAPP_URL,
} from "@/lib/site";

const TOTAL_FRAMES = SEQUENCE_CONFIG.totalFrames;

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Maps normalized scroll progress [0..1] to continuous frame index [0..TOTAL_FRAMES-1]
 * plus subtle camera framing parameters so text never covers the emblem.
 */
function sampleChoreography(progress: number, isMobile: boolean) {
  const p = clamp01(progress);

  let frameFloat = 0;
  let scale = 1.0;
  let offsetX = 0; // fraction of viewport width
  let offsetY = 0; // fraction of viewport height
  let sweepProgress = -1; // -1 = inactive, [0..1] = gold light sweep pass
  let obsidianMix = 0; // 0 = #1B1C1E charcoal matte, 1 = #060607 deep obsidian peak

  if (p <= 0.15) {
    // Beat 1: Hold assembled front-on emblem
    const t = p / 0.15;
    frameFloat = 0;
    scale = lerp(1.0, 1.02, smoothstep(t));
    obsidianMix = 0;
  } else if (p <= 0.4) {
    // Beat 2: Rotate 3D emblem and crack open layers; text on left
    const t = easeInOutCubic((p - 0.15) / 0.25);
    frameFloat = lerp(0, 127, t);
    scale = lerp(1.02, 1.055, t);
    offsetX = isMobile ? 0 : lerp(0, 0.085, smoothstep(Math.min(1, t * 1.15)));
    sweepProgress = clamp01((p - 0.24) / 0.18);
    obsidianMix = lerp(0, 0.35, t);
  } else if (p <= 0.65) {
    // Beat 3: Expand layers further into floating gold architecture; text on right
    const t = easeInOutCubic((p - 0.4) / 0.25);
    frameFloat = lerp(127, TOTAL_FRAMES - 1, t);
    scale = lerp(1.055, 1.03, t);
    offsetX = isMobile ? 0 : lerp(0.085, -0.085, smoothstep(t));
    if (p >= 0.42 && p <= 0.6) {
      sweepProgress = clamp01((p - 0.42) / 0.18);
    }
    obsidianMix = lerp(0.35, 1, smoothstep(t));
  } else if (p <= 0.85) {
    // Beat 4: Fully exploded peak hold with slow hypnotic drift; text on left
    const t = (p - 0.65) / 0.2;
    const ease = smoothstep(t);
    frameFloat = TOTAL_FRAMES - 1;
    scale = lerp(1.03, 1.07, ease);
    offsetX = isMobile ? 0 : lerp(-0.085, 0.075, smoothstep(Math.min(1, t * 1.8)));
    offsetY = Math.sin(t * Math.PI) * -0.012;
    obsidianMix = 1;
  } else {
    // Beat 5: Reverse smoothly back to assembled emblem; centered CTA
    const t = easeInOutCubic((p - 0.85) / 0.15);
    frameFloat = lerp(TOTAL_FRAMES - 1, 0, t);
    scale = lerp(1.07, 0.985, t);
    offsetX = isMobile ? 0 : lerp(0.075, 0, smoothstep(t));
    offsetY = isMobile ? lerp(0, -0.08, smoothstep(t)) : lerp(0, -0.07, smoothstep(t));
    sweepProgress = clamp01((p - 0.87) / 0.11);
    obsidianMix = lerp(1, 0, smoothstep(t));
  }

  return {
    frameFloat,
    scale,
    offsetX,
    offsetY,
    sweepProgress,
    obsidianMix,
  };
}

/**
 * Draw an image onto the canvas centered with balanced aspect fit
 * so the emblem feels full-bleed yet never crops awkwardly on any screen.
 * No ctx.filter blur is used so rendering stays GPU/CPU fast on all devices.
 */
function drawFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  offsetX: number,
  offsetY: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const viewRatio = width / height;

  let drawW: number;
  let drawH: number;

  if (viewRatio > imgRatio) {
    // Wide desktop: fill height gracefully so emblem sits prominently in frame
    drawH = height * 0.98;
    drawW = drawH * imgRatio;
    if (drawW < width * 0.82) {
      drawW = width * 0.82;
      drawH = drawW / imgRatio;
    }
  } else {
    // Portrait / narrow tablet / mobile: prioritize keeping full emblem visible
    drawW = width * 1.14;
    drawH = drawW / imgRatio;
    if (drawH > height * 0.82) {
      drawH = height * 0.82;
      drawW = drawH * imgRatio;
    }
  }

  drawW *= scale;
  drawH *= scale;

  const dx = (width - drawW) / 2 + width * offsetX;
  const dy = (height - drawH) / 2 + height * offsetY;

  ctx.drawImage(img, dx, dy, drawW, drawH);

  // Feather the exact drawn image bounds to transparent so edges never show a seam
  ctx.save();
  ctx.globalCompositeOperation = "destination-in";
  ctx.translate(dx + drawW * 0.5, dy + drawH * 0.5);
  ctx.scale(Math.max(1, drawW * 0.5), Math.max(1, drawH * 0.5));
  const maskGrad = ctx.createRadialGradient(0, 0, 0.44, 0, 0, 0.98);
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
  const direct = frames[targetIdx];
  if (direct && direct.complete && direct.naturalWidth > 0) return direct;

  for (let dist = 1; dist < frames.length; dist++) {
    const lo = targetIdx - dist;
    if (lo >= 0) {
      const img = frames[lo];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
    const hi = targetIdx + dist;
    if (hi < frames.length) {
      const img = frames[hi];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
  }
  return null;
}

/**
 * Reduced-motion static editorial presentation:
 * calm still emblem + all 5 story beats in normal vertical flow.
 */
function ReducedMotionHero() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-[#1B1C1E] pt-28 pb-20 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 alignment-grid opacity-70" />
      <div className="pointer-events-none absolute inset-0 radial-warm" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#FFE3A0] sm:text-3xl lg:text-4xl">
            Xyron – Digital Solutions for Businesses
          </h1>
          <p className="body-copy mx-auto mt-2 max-w-xl text-base leading-relaxed sm:text-lg">
            Web development, AI automation, and cybersecurity in Sri Lanka.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={SEQUENCE_CONFIG.mobileStart}
              type="image/webp"
            />
            <img
              src={SEQUENCE_CONFIG.desktopStart}
              alt="Assembled gold Xyron emblem"
              className="h-auto w-full canvas-edge-mask"
            />
          </picture>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/8 pt-14 md:grid-cols-3">
          <div>
            <h2 className="heading-gradient font-display text-2xl font-bold tracking-[-0.03em]">
              Websites and apps, built around you.
            </h2>
            <p className="body-copy mt-3 text-base leading-relaxed">
              Business sites, online stores, portals, custom software, SaaS, mobile apps and PWAs.
            </p>
          </div>
          <div>
            <h2 className="heading-gradient font-display text-2xl font-bold tracking-[-0.03em]">
              Systems that save you time.
            </h2>
            <p className="body-copy mt-3 text-base leading-relaxed">
              AI chatbots, document search, workflow automation, dashboards, APIs and IoT.
            </p>
          </div>
          <div>
            <h2 className="heading-gradient font-display text-2xl font-bold tracking-[-0.03em]">
              Secure and supported.
            </h2>
            <p className="body-copy mt-3 text-base leading-relaxed">
              Vulnerability assessments within written scope, cloud and DevOps, backups and IT support.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="heading-gradient font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            Tell us what you need built.
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold rounded-full px-7 py-3.5 text-sm"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/request-quote"
              className="btn-gradient-border rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function EmblemScrollytelling() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <ReducedMotionHero />;
  }
  return <ScrollSequenceStage />;
}

function ScrollSequenceStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Beat 1: 0.00 - 0.15 (bottom subtitle framing the assembled emblem)
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.11, 0.165], [1, 1, 0]);
  const beat1BottomY = useTransform(scrollYProgress, [0, 0.15], [0, 22]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  // Beat 2: 0.15 - 0.40 (left side)
  const beat2Opacity = useTransform(
    scrollYProgress,
    [0.16, 0.22, 0.35, 0.41],
    [0, 1, 1, 0]
  );
  const beat2X = useTransform(
    scrollYProgress,
    [0.16, 0.23, 0.35, 0.41],
    [-40, 0, 0, -24]
  );

  // Beat 3: 0.40 - 0.65 (right side)
  const beat3Opacity = useTransform(
    scrollYProgress,
    [0.41, 0.47, 0.6, 0.66],
    [0, 1, 1, 0]
  );
  const beat3X = useTransform(
    scrollYProgress,
    [0.41, 0.48, 0.6, 0.66],
    [40, 0, 0, 24]
  );

  // Beat 4: 0.65 - 0.85 (left side, fully exploded)
  const beat4Opacity = useTransform(
    scrollYProgress,
    [0.66, 0.71, 0.81, 0.86],
    [0, 1, 1, 0]
  );
  const beat4X = useTransform(
    scrollYProgress,
    [0.66, 0.72, 0.81, 0.86],
    [-40, 0, 0, -24]
  );

  // Beat 5: 0.85 - 1.00 (centered reassembly CTA)
  const beat5Opacity = useTransform(scrollYProgress, [0.87, 0.93, 1], [0, 1, 1]);
  const beat5Y = useTransform(scrollYProgress, [0.87, 0.94, 1], [28, 0, 0]);
  const beat5Pointer = useTransform(scrollYProgress, (v) =>
    v > 0.87 ? "auto" : "none"
  );

  // Subtle side scrims synced to left/right copy so readability is effortless
  const leftScrimOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.22, 0.35, 0.41, 0.65, 0.71, 0.81, 0.87],
    [0, 0.85, 0.85, 0, 0, 0.85, 0.85, 0]
  );
  const rightScrimOpacity = useTransform(
    scrollYProgress,
    [0.4, 0.47, 0.6, 0.66],
    [0, 0.85, 0.85, 0]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let idleTimerId = 0;
    let isMobile = window.innerWidth < 768;
    let inView = true;
    let pageVisible = !document.hidden;

    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let sectionTop = 0;
    let maxScroll = 1;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastRenderedKey = "";
    let lastChapter = "01";
    let lastBgColor = "";
    let lastSweepKey = "";
    let lastProgressStr = "";

    const measureSection = () => {
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
    };

    const readScrollProgress = () => {
      targetProgress = clamp01((window.scrollY - sectionTop) / maxScroll);
    };

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      viewW = Math.max(1, rect.width || window.innerWidth);
      viewH = Math.max(1, rect.height || window.innerHeight);
      isMobile = window.innerWidth < 768;

      // Cap DPR to slash pixel fill rate while keeping crisp motion clarity
      const maxDpr = isMobile ? 1.25 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureSection();
      lastRenderedKey = "";
    };

    const renderState = () => {
      const choreo = sampleChoreography(currentProgress, isMobile);
      const targetFrameIdx = Math.round(choreo.frameFloat);
      const frameImg = getNearestLoadedFrame(frames, targetFrameIdx);

      // Update backdrop seamless blend from #1B1C1E -> #060607 only when changed
      if (backdropRef.current) {
        const r = Math.round(lerp(27, 5, choreo.obsidianMix));
        const g = Math.round(lerp(28, 5, choreo.obsidianMix));
        const b = Math.round(lerp(30, 6, choreo.obsidianMix));
        const color = `rgb(${r}, ${g}, ${b})`;
        if (color !== lastBgColor) {
          backdropRef.current.style.backgroundColor = color;
          lastBgColor = color;
        }
      }

      // Update subtle gold light sweep only when changed
      if (sweepRef.current) {
        if (choreo.sweepProgress >= 0 && choreo.sweepProgress <= 1) {
          const xPct = lerp(-70, 70, choreo.sweepProgress).toFixed(1);
          const alpha = (Math.sin(choreo.sweepProgress * Math.PI) * 0.9).toFixed(2);
          const sweepKey = `${xPct}_${alpha}`;
          if (sweepKey !== lastSweepKey) {
            sweepRef.current.style.opacity = alpha;
            sweepRef.current.style.transform = `translate3d(${xPct}%, 0, 0)`;
            lastSweepKey = sweepKey;
          }
        } else if (lastSweepKey !== "off") {
          sweepRef.current.style.opacity = "0";
          lastSweepKey = "off";
        }
      }

      // Update hairline progress bar only when changed
      if (progressBarRef.current) {
        const progStr = currentProgress.toFixed(3);
        if (progStr !== lastProgressStr) {
          progressBarRef.current.style.transform = `scaleX(${progStr})`;
          lastProgressStr = progStr;
        }
      }

      // Update chapter index only when it changes
      const chapter =
        currentProgress < 0.15
          ? "01"
          : currentProgress < 0.4
          ? "02"
          : currentProgress < 0.65
          ? "03"
          : currentProgress < 0.85
          ? "04"
          : "05";
      if (chapter !== lastChapter && chapterRef.current) {
        lastChapter = chapter;
        chapterRef.current.textContent = chapter;
      }

      const renderKey = `${frameImg?.src ?? "none"}_${choreo.scale.toFixed(
        3
      )}_${choreo.offsetX.toFixed(3)}_${choreo.offsetY.toFixed(3)}_${viewW}x${viewH}`;

      if (frameImg && renderKey !== lastRenderedKey) {
        ctx.clearRect(0, 0, viewW, viewH);
        drawFrame(
          ctx,
          frameImg,
          viewW,
          viewH,
          choreo.scale,
          choreo.offsetX,
          choreo.offsetY
        );
        lastRenderedKey = renderKey;
      }
    };

    const scheduleTick = () => {
      if (cancelled || rafId || !inView || !pageVisible) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      rafId = 0;
      if (cancelled || !inView || !pageVisible) return;

      // Weighted cinematic damping so mouse wheel ticks glide smoothly
      const diff = targetProgress - currentProgress;
      const moving = Math.abs(diff) > 0.0005;
      currentProgress = moving ? currentProgress + diff * 0.16 : targetProgress;

      renderState();

      // Demand-driven: stop RAF completely once settled!
      if (moving) {
        scheduleTick();
      }
    };

    const loadSingleFrame = (index: number, mobile: boolean): Promise<void> => {
      return new Promise((resolve) => {
        if (cancelled) return resolve();
        const existing = frames[index];
        if (existing && existing.complete && existing.naturalWidth > 0) {
          return resolve();
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getSequenceFrameUrl(index + 1, mobile);
        img.onload = () => {
          const finish = () => {
            if (cancelled) return resolve();
            frames[index] = img;
            if (index === 0) {
              setFirstFrameReady(true);
            }
            lastRenderedKey = "";
            if (inView && pageVisible) {
              scheduleTick();
            }
            resolve();
          };
          if (typeof img.decode === "function") {
            img.decode().then(finish, finish);
          } else {
            finish();
          }
        };
        img.onerror = () => resolve();
      });
    };

    // Smart strided preload: drastically lowers RAM, bandwidth & decode CPU
    // Desktop: 96 frames (stride 2) | Mobile: 64 frames (stride 3) | Data Saver: 32 frames (stride 6)
    const preloadSequence = async () => {
      const mobile = isMobile;
      await Promise.all([
        loadSingleFrame(0, mobile),
        loadSingleFrame(TOTAL_FRAMES - 1, mobile),
      ]);
      if (cancelled) return;

      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const saveData = Boolean(conn?.saveData);
      const primaryStride = saveData ? 6 : mobile ? 6 : 4;
      const finalStride = saveData ? 6 : mobile ? 3 : 2;
      const concurrency = saveData ? 2 : mobile ? 3 : 4;

      const priority: number[] = [];
      const remainder: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES - 1; i++) {
        if (i % primaryStride === 0) {
          priority.push(i);
        } else if (i % finalStride === 0) {
          remainder.push(i);
        }
      }

      const loadQueue = async (indices: number[]) => {
        let cursor = 0;
        const worker = async () => {
          while (!cancelled && cursor < indices.length) {
            const idx = indices[cursor++];
            await loadSingleFrame(idx, mobile);
          }
        };
        await Promise.all(
          Array.from({ length: concurrency }, () => worker())
        );
      };

      const startDeferred = async () => {
        if (cancelled) return;
        await loadQueue(priority);
        if (remainder.length > 0 && !cancelled) {
          await loadQueue(remainder);
        }
      };

      // Defer bulk frame downloads until the browser is idle after initial paint
      const ric = (window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      }).requestIdleCallback;
      if (typeof ric === "function") {
        ric(() => {
          void startDeferred();
        }, { timeout: 600 });
      } else {
        idleTimerId = window.setTimeout(() => {
          void startDeferred();
        }, 120);
      }
    };

    const onScroll = () => {
      readScrollProgress();
      scheduleTick();
    };

    const onResize = () => {
      updateCanvasSize();
      readScrollProgress();
      scheduleTick();
    };

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (pageVisible && inView) {
        readScrollProgress();
        scheduleTick();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = Boolean(entry?.isIntersecting);
        if (inView && pageVisible) {
          measureSection();
          readScrollProgress();
          scheduleTick();
        } else if (!inView && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(section);

    updateCanvasSize();
    readScrollProgress();
    currentProgress = targetProgress;
    renderState();

    void preloadSequence();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimerId) window.clearTimeout(idleTimerId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Xyron emblem showcase"
      className="relative h-[420vh] w-full bg-[#1B1C1E]"
    >
      {/* Sticky full-screen stage */}
      <div
        ref={backdropRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#1B1C1E]"
      >
        {/* Ultra-subtle alignment grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-55"
        />

        {/* Soft warm ambient radial glow behind emblem */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 radial-warm"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[64vh] w-[64vh] -translate-x-1/2 -translate-y-1/2 rounded-full glow-gold-soft"
        />

        {/* Instant-paint fallback image before canvas frame 1 finishes decoding */}
        {!firstFrameReady && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <picture className="flex h-full w-full items-center justify-center">
              <source
                media="(max-width: 767px)"
                srcSet={SEQUENCE_CONFIG.mobileStart}
                type="image/webp"
              />
              <img
                src={SEQUENCE_CONFIG.desktopStart}
                alt="Assembled gold Xyron emblem"
                fetchPriority="high"
                decoding="sync"
                className="h-[82vh] w-auto max-w-[114vw] object-contain canvas-edge-mask mix-blend-lighten md:h-[98vh] md:max-w-none"
              />
            </picture>
          </div>
        )}

        {/* Full-bleed hardware-accelerated HTML5 Canvas with soft feathered edge mask */}
        <canvas
          ref={canvasRef}
          aria-label="Animated gold Xyron emblem separating into layered precision plates and reassembling on scroll"
          role="img"
          className="absolute inset-0 h-full w-full canvas-edge-mask mix-blend-lighten"
          style={{
            opacity: firstFrameReady ? 1 : 0,
            transition: "opacity 350ms ease",
          }}
        />

        {/* Cinematic subtle gold light sweep */}
        <div
          ref={sweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -inset-x-[40%] gold-sweep opacity-0 will-change-transform"
        />

        {/* Top & bottom subtle vignette so fixed chrome and edge text stay razor crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1B1C1E]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1B1C1E]/85 via-[#1B1C1E]/30 to-transparent"
        />

        {/* Adaptive side scrims for effortless text legibility on desktop */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: leftScrimOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-[#0C0C0E]/85 via-[#0C0C0E]/40 to-transparent md:block"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: rightScrimOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-gradient-to-l from-[#0C0C0E]/85 via-[#0C0C0E]/40 to-transparent md:block"
        />

        {/* Mobile bottom readability scrim for beats 2-4 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] bg-gradient-to-t from-[#0D0E10]/95 via-[#0D0E10]/55 to-transparent md:hidden"
        />

        {/* Story Beat 1 (0-15%): Subtitle framing the assembled emblem */}
        <motion.div
          style={{ opacity: beat1Opacity }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end px-5 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.75rem))] pb-16 text-center sm:px-8 sm:pt-24 sm:pb-14"
        >
          <motion.div style={{ y: beat1BottomY }} className="max-w-2xl">
            <h1 className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-[#FFE3A0] sm:text-2xl lg:text-3xl">
              Xyron – Digital Solutions for Businesses
            </h1>
            <p className="body-copy mt-1.5 text-[13.5px] leading-relaxed sm:mt-2 sm:text-base lg:text-[17px]">
              Web development, AI automation, and cybersecurity in Sri Lanka.
            </p>
          </motion.div>
        </motion.div>

        {/* Minimal scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[max(0.9rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/45">
            Scroll
          </span>
          <span className="h-4 w-px bg-gradient-to-b from-[#F5C64F]/75 to-transparent" />
        </motion.div>

        {/* Story Beat 2 (15-40%): Left */}
        <motion.div
          style={{ opacity: beat2Opacity, x: beat2X }}
          className="pointer-events-none absolute inset-0 z-10 flex items-end px-5 pb-[max(3.75rem,calc(env(safe-area-inset-bottom)+2.5rem))] sm:px-10 md:items-center md:pb-0 lg:px-14 xl:px-24"
        >
          <div className="max-w-md md:max-w-[330px] lg:max-w-[390px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              01 · Products
            </p>
            <h2 className="heading-gradient font-display text-[1.75rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[46px]">
              Websites and apps, built around you.
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              Business sites, online stores, portals, custom software, SaaS,
              mobile apps and PWAs.
            </p>
          </div>
        </motion.div>

        {/* Story Beat 3 (40-65%): Right */}
        <motion.div
          style={{ opacity: beat3Opacity, x: beat3X }}
          className="pointer-events-none absolute inset-0 z-10 flex items-end justify-start px-5 pb-[max(3.75rem,calc(env(safe-area-inset-bottom)+2.5rem))] text-left sm:px-10 md:items-center md:justify-end md:pb-0 md:text-right lg:px-14 xl:px-24"
        >
          <div className="max-w-md md:max-w-[330px] lg:max-w-[390px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              02 · Automation
            </p>
            <h2 className="heading-gradient font-display text-[1.75rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[46px]">
              Systems that save you time.
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              AI chatbots, document search, workflow automation, dashboards,
              APIs and IoT.
            </p>
          </div>
        </motion.div>

        {/* Story Beat 4 (65-85%): Left, fully exploded */}
        <motion.div
          style={{ opacity: beat4Opacity, x: beat4X }}
          className="pointer-events-none absolute inset-0 z-10 flex items-end px-5 pb-[max(3.75rem,calc(env(safe-area-inset-bottom)+2.5rem))] sm:px-10 md:items-center md:pb-0 lg:px-14 xl:px-24"
        >
          <div className="max-w-md md:max-w-[330px] lg:max-w-[390px]">
            <p className="mb-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5C64F] sm:mb-3">
              03 · Operations
            </p>
            <h2 className="heading-gradient font-display text-[1.75rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[46px]">
              Secure and supported.
            </h2>
            <p className="body-copy mt-3 text-[14px] leading-[1.65] sm:mt-4 sm:text-base lg:text-[17px]">
              Vulnerability assessments within written scope, cloud and DevOps,
              backups and IT support.
            </p>
          </div>
        </motion.div>

        {/* Story Beat 5 (85-100%): Centered reassembled CTA */}
        <motion.div
          style={{
            opacity: beat5Opacity,
            y: beat5Y,
            pointerEvents: beat5Pointer,
          }}
          className="absolute inset-x-0 bottom-[max(1.75rem,calc(env(safe-area-inset-bottom)+1rem))] z-20 flex flex-col items-center px-4 text-center sm:bottom-12 sm:px-6 lg:bottom-14"
        >
          <div className="mx-auto w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#141517]/74 px-4 py-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:w-auto sm:max-w-lg sm:rounded-[20px] sm:px-6 sm:py-4">
            <h2 className="heading-gradient font-display text-xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-2xl lg:text-[28px]">
              Tell us what you need built.
            </h2>
            <div className="mt-3.5 flex flex-col items-center justify-center gap-2.5 sm:mt-4 sm:flex-row sm:gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold min-h-[38px] w-full max-w-[230px] rounded-full px-5 py-2 text-xs sm:min-h-[40px] sm:w-auto sm:max-w-none sm:px-6 sm:py-2.5 sm:text-[13px]"
              >
                Chat on WhatsApp
              </a>
              <Link
                href="/request-quote"
                className="btn-gradient-border min-h-[38px] w-full max-w-[230px] rounded-full px-5 py-2 text-xs font-medium sm:min-h-[40px] sm:w-auto sm:max-w-none sm:px-6 sm:py-2.5 sm:text-[13px]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Subtle chapter counter pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 z-10 flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0e0f11]/65 px-2.5 py-1 font-display text-[10.5px] tracking-[0.18em] text-white/45 backdrop-blur-md sm:right-6 sm:bottom-5 sm:px-3 sm:text-[11px] lg:right-10"
        >
          <span ref={chapterRef} className="text-[#FFE3A0]">
            01
          </span>
          <span>/</span>
          <span>05</span>
        </div>

        {/* Hairline scroll progress rail */}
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
