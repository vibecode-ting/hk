import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const RAMP = "  .:+=#%@";
const TOKENS = ["vlan.10", "fiber.ok", "sip.200", "api.ts", "otdr:0.18", "nvr.rec"];

/**
 * Cobalt 8x16 ASCII signal field.
 * Runs at ~30fps with a subtle pointer lens, pauses when off-screen,
 * and paints a single composed still under prefers-reduced-motion.
 */
export function AsciiSignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const readPalette = () => {
      const s = getComputedStyle(document.documentElement);
      return [
        s.getPropertyValue("--color-glyph-1").trim() || "oklch(89% 0.025 254)",
        s.getPropertyValue("--color-glyph-2").trim() || "oklch(81% 0.045 255)",
        s.getPropertyValue("--color-glyph-3").trim() || "oklch(70% 0.085 256)",
        s.getPropertyValue("--color-glyph-4").trim() || "oklch(58% 0.13 257)",
        s.getPropertyValue("--color-accent-deep").trim() || "oklch(42% 0.2 262)",
      ];
    };

    let palette = readPalette();
    let width = 0;
    let height = 0;
    const cellW = 10;
    const cellH = 18;
    let pointerX = -999;
    let pointerY = -999;
    let inView = true;
    let raf = 0;
    let lastDraw = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "top";
    };

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);

      for (let r = 0; r < rows; r++) {
        // Keep left side calmer where the display headline sits
        const yNorm = r / Math.max(1, rows - 1);
        for (let c = 0; c < cols; c++) {
          const xNorm = c / Math.max(1, cols - 1);
          const x = c * cellW;
          const y = r * cellH;

          // Signal wave flowing left-to-right (raw -> structured on right)
          const wave =
            Math.sin(xNorm * 5.2 - timeSec * 0.9 + Math.cos(yNorm * 3.4 + timeSec * 0.35)) * 0.5 +
            Math.cos(yNorm * 6.0 + xNorm * 2.5 - timeSec * 0.55) * 0.5;

          const rightBias = Math.max(0, (xNorm - 0.12) * 1.12);
          let intensity = (wave * 0.5 + 0.5) * rightBias;

          if (pointerX > 0) {
            const dx = x - pointerX;
            const dy = y - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist < 160) {
              intensity += (1 - dist / 160) * 0.42;
            }
          }

          if (intensity < 0.18) continue;

          const clamped = Math.min(0.99, intensity);
          const idx = Math.floor(clamped * (RAMP.length - 1));
          const colorIdx = Math.min(palette.length - 1, Math.floor(clamped * palette.length));

          ctx.fillStyle = palette[colorIdx];

          // Occasional engineering telemetry token along active horizontal lanes
          if (r % 7 === 3 && c % 19 === 4 && clamped > 0.58 && xNorm > 0.35) {
            const tok = TOKENS[(r + c) % TOKENS.length];
            ctx.fillText(tok, x, y);
            c += tok.length;
            continue;
          }

          ctx.fillText(RAMP[idx], x, y);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    resize();
    palette = readPalette();
    draw(1.8);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!inView || reduceMotion) return;
      if (now - lastDraw < 33) return;
      lastDraw = now;
      draw(now / 1000);
    };

    if (!reduceMotion) {
      raf = requestAnimationFrame(loop);
    }

    const parent = canvas.parentElement;
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
