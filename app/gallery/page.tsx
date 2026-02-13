"use client";

export default function GalleryPage() {
  /* Replace with your actual photo paths in /public */
  const heroPhoto = "/hero-vignesh.jpg";
  const memoryPhotos = [
    "/mem1.jpg",
    "/mem2.jpg",
    "/mem3.jpg",
    "/mem4.jpg",
    "/mem5.jpg",
    "/mem6.jpg",
    "/mem7.jpg",
    "/mem8.jpg",
    "/mem9.jpg",
    "/mem10.jpg",
    "/mem11.jpg",
    "/mem12.jpg",
  ];

  return (
    <div className="min-h-screen bg-[#1a1a1a] font-sans">
      {/* ─── HERO / MEMORIES SECTION ─── */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#222] to-[#2a2a2a]">
        <div className="mx-auto flex max-w-5xl flex-col md:flex-row items-center gap-8 px-6 py-12 md:py-16">
          {/* Left — Photo card with flowers */}
          <div className="relative flex-shrink-0">
            {/* Decorative flowers */}
            <div className="absolute -top-4 -left-4 z-20 text-4xl select-none drop-shadow-lg">🌼</div>
            <div className="absolute top-8 -left-6 z-20 text-3xl select-none drop-shadow-lg">🌼</div>
            <div className="absolute -top-2 left-16 z-20 text-2xl select-none drop-shadow-lg">🌼</div>

            <div className="relative h-[300px] w-[220px] overflow-hidden rounded-xl border-[5px] border-[#b71c1c] bg-[#b71c1c] shadow-2xl">
              <img
                src={heroPhoto}
                alt="Vignesh"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right — Film strip & text */}
          <div className="relative flex flex-col items-start gap-4">
            {/* Film strip decoration */}
            <div className="relative w-full">
              <div
                className="absolute -top-6 right-0 w-[300px] h-[100px] opacity-40 pointer-events-none"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, #555 0px, #555 10px, transparent 10px, transparent 20px)",
                  transform: "rotate(-15deg)",
                  borderRadius: "4px",
                  maskImage: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
                  WebkitMaskImage: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
                }}
              />
              {/* Film strip SVG */}
              <svg
                className="absolute -top-10 right-0 opacity-30"
                width="280"
                height="90"
                viewBox="0 0 280 90"
                style={{ transform: "rotate(-15deg)" }}
              >
                <rect x="0" y="0" width="280" height="90" rx="6" fill="#8B7355" />
                {/* Sprocket holes top */}
                {Array.from({ length: 14 }).map((_, i) => (
                  <rect key={`t${i}`} x={5 + i * 20} y="4" width="10" height="8" rx="2" fill="#222" />
                ))}
                {/* Sprocket holes bottom */}
                {Array.from({ length: 14 }).map((_, i) => (
                  <rect key={`b${i}`} x={5 + i * 20} y="78" width="10" height="8" rx="2" fill="#222" />
                ))}
              </svg>
            </div>

            <h2
              className="text-5xl md:text-6xl text-[#c62828] mt-8 z-10"
              style={{
                fontFamily: "'Segoe Script', 'Brush Script MT', 'Palace Script MT', cursive",
                fontStyle: "italic",
              }}
            >
              Memories
            </h2>

            <p className="max-w-sm text-xs md:text-sm leading-6 tracking-wide text-gray-300 italic uppercase z-10">
              &ldquo;These moments are not just pictures they are memories of a
              soul who makes life brighter.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ─── YOUR MEMORIES WILL NEVER FADE ─── */}
      <section className="w-full bg-[#111] py-10 px-4">
        <h3 className="mb-8 text-center text-lg md:text-xl font-bold tracking-[0.25em] text-white uppercase">
          Your Memories Will Never Fade
        </h3>

        {/* Film-strip style photo grid */}
        <div className="mx-auto max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
          {memoryPhotos.map((src, i) => (
            <div key={i} className="group relative">
              {/* Film strip frame */}
              <div className="relative bg-[#222] rounded-sm shadow-lg overflow-hidden" style={{ width: "150px" }}>
                {/* Top sprocket holes */}
                <div className="flex justify-between px-1 py-1 bg-[#1a1a1a]">
                  {Array.from({ length: 6 }).map((_, j) => (
                    <div key={j} className="w-3 h-2 rounded-sm bg-[#333] border border-[#444]" />
                  ))}
                </div>

                {/* Photo */}
                <div className="px-2 py-1">
                  <div className="h-[120px] w-full overflow-hidden rounded-sm">
                    <img
                      src={src}
                      alt={`Memory ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Bottom sprocket holes */}
                <div className="flex justify-between px-1 py-1 bg-[#1a1a1a]">
                  {Array.from({ length: 6 }).map((_, j) => (
                    <div key={j} className="w-3 h-2 rounded-sm bg-[#333] border border-[#444]" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Memories button */}
        <div className="mt-10 flex justify-center">
          <button className="rounded-full bg-blue-700 px-10 py-3 text-sm font-bold tracking-widest text-white uppercase shadow-lg transition hover:bg-blue-600 cursor-pointer">
            Memories
          </button>
        </div>
      </section>
    </div>
  );
}
