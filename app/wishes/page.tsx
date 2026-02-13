"use client";

export default function WishesPage() {
  /* Replace these with your actual image paths in /public */
  const heroVideo = "/hero-vignesh.mp4";
  const galleryImages = [
    "/gallery1.jpg",
    "/gallery2.jpg",
    "/gallery3.jpg",
    "/gallery4.jpg",
  ];

  const wishes = [
    "happy birthday my frd in a life time be happy",
    "happy birthday my frd in a life time be happy",
    "happy birthday my frd in a life time be happy",
    "happy birthday my frd in a life time be happy",
  ];

  return (
    <div className="min-h-screen bg-black font-sans">
      {/* ─── HERO SECTION ─── */}
      <div className="relative w-full bg-black overflow-hidden" style={{ minHeight: "420px" }}>
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />

        {/* Hearts */}
        <div className="absolute top-8 left-8 z-20 flex gap-2 text-red-600 text-3xl">
          <span>❤️</span>
          <span>❤️</span>
        </div>

        {/* Hero portrait image */}
        <div className="absolute right-0 top-0 h-full w-full md:w-[60%] overflow-hidden">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            className="h-full w-full object-cover object-top opacity-80"
            style={{ filter: "grayscale(30%)" }}
          />
          {/* Dark bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
        </div>
      </div>

      {/* ─── GALLERY SECTION ─── */}
      <div className="w-full bg-white py-12 px-4">
        <div className="mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          {galleryImages.map((src, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-lg shadow-lg border-[4px] border-red-800 bg-red-900"
              style={{
                width: "160px",
                height: "200px",
                transform: `rotate(${i % 2 === 0 ? "-2" : "2"}deg)`,
              }}
            >
              <img
                src={src}
                alt={`Gallery photo ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ─── WISHES CARDS SECTION ─── */}
      <div className="w-full bg-white py-12 px-4">
        <div className="mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          {wishes.map((msg, i) => (
            <div
              key={i}
              className="flex items-start rounded-xl border-[3px] border-red-700 bg-white p-5 shadow-md"
              style={{ width: "160px", minHeight: "180px" }}
            >
              <p className="text-sm font-semibold leading-relaxed text-red-700">
                {msg}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
