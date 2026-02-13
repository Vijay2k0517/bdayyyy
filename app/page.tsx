"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/* ── Matrix Rain Canvas ── */
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);
    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#c0396880";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.5 ? "#c0396880" : "#88225580";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 45);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ zIndex: 0 }}
    />
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black font-sans">
      {/* ─── HERO SECTION ─── */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        {/* Matrix rain background */}
        <MatrixRain />

        {/* Mock video overlay (centered play button) */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition hover:bg-white/20 cursor-pointer">
              <svg
                className="ml-1 h-8 w-8 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-sm tracking-widest text-white/50 uppercase">
              Play Video
            </p>
          </div>
        </div>
      </section>

      {/* ─── BIRTHDAY GREETING SECTION ─── */}
      <section className="relative w-full bg-white px-6 py-16 md:py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:items-start md:gap-16">
          {/* Left — Photo card */}
          <div className="relative flex-shrink-0">
            <div className="relative h-[340px] w-[280px] overflow-hidden rounded-2xl bg-[#b71c1c] shadow-2xl">
              {/* Placeholder silhouette image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="h-full w-full text-[#d32f2f]"
                  viewBox="0 0 280 340"
                  fill="none"
                >
                  <rect width="280" height="340" fill="#b71c1c" />
                  <circle cx="140" cy="110" r="55" fill="#c6494980" />
                  <ellipse cx="140" cy="270" rx="80" ry="90" fill="#c6494980" />
                </svg>
              </div>

              {/* Name overlay */}
              <div className="absolute bottom-4 left-4 z-10">
                <h2
                  className="text-5xl font-black uppercase leading-none tracking-tight text-white"
                  style={{ fontStyle: "italic" }}
                >
                  <span className="text-[#ffcdd2]">V</span>IGNESH
                </h2>
              </div>
            </div>
          </div>

          {/* Right — Text content */}
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h2
                className="text-5xl md:text-6xl font-light text-[#c62828]"
                style={{ fontFamily: "'Segoe Script', 'Brush Script MT', 'Palace Script MT', cursive" }}
              >
                Happy birthday
              </h2>
              <h3
                className="mt-1 text-5xl md:text-6xl font-light text-[#c62828]"
                style={{ fontFamily: "'Segoe Script', 'Brush Script MT', 'Palace Script MT', cursive" }}
              >
                VIGNESH
              </h3>
            </div>

            <p className="max-w-md text-xs leading-6 tracking-wider text-gray-700 uppercase">
              Wishing you a beautiful birthday filled with peace, smiles, and
              everything your heart hopes for. May this new year bring you
              closer to your dreams and surround you with love, laughter, and
              good moments always.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
