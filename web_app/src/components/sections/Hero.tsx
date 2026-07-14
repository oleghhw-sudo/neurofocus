import { SectionReveal } from "@/components/SectionReveal";

const heroNavItems = [
  { href: "#concept", label: "Philosophy" },
  { href: "#experience", label: "Experience" },
  { href: "#reader", label: "Reader" },
  { href: "#library", label: "Library" },
  { href: "#outcome", label: "Return" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="section-anchor relative min-h-screen bg-[#1c1412] p-4 md:p-6"
    >
      <div className="section-gradient-hero" />
      <div className="section-grain" />
      <div className="relative min-h-[calc(100svh-2rem)] overflow-hidden rounded-[1.65rem] bg-[#171110] md:min-h-[calc(100svh-3rem)] md:rounded-[2rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_34%,rgba(242,208,160,0.12),transparent_28%),linear-gradient(180deg,rgba(24,17,15,0.84)_0%,rgba(46,31,24,0.52)_45%,rgba(18,12,11,0.9)_100%)]" />
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Animated immersive field"
        >
          <source
            src="/images/assets/Extend_duration__extended_202605122127.mp4"
            type="video/mp4"
          />
        </video>
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-65 mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_62%_34%,rgba(242,208,160,0.18),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0.14)_38%,rgba(0,0,0,0.78)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.84)_82%)]" />
        <div className="pointer-events-none absolute bottom-0 right-0 z-[1] h-28 w-32 bg-[radial-gradient(circle_at_bottom_right,rgba(19,13,12,0.96)_0%,rgba(19,13,12,0.82)_34%,rgba(19,13,12,0.16)_72%,transparent_100%)] blur-[2px]" />

        <div className="absolute inset-x-0 top-0 z-20 flex justify-center px-4">
          <nav
            aria-label="Hero"
            className="flex max-w-full items-center gap-3 overflow-x-auto rounded-b-[1.35rem] bg-[#0a0b0d]/86 px-4 py-2 shadow-[0_18px_36px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10 backdrop-blur-md [scrollbar-width:none] sm:gap-4 sm:px-5 md:gap-10 md:px-8 md:py-3 [&::-webkit-scrollbar]:hidden"
          >
            {heroNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[rgba(225,224,204,0.78)] transition-colors duration-300 hover:text-[#E1E0CC] sm:text-[0.7rem] md:text-[0.78rem]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <SectionReveal className="absolute inset-x-0 bottom-0 z-10 p-5 pb-7 sm:p-7 md:p-10 xl:p-12">
          <div className="grid items-end gap-5 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <p className="mb-3 text-[0.58rem] font-medium uppercase tracking-[0.3em] text-[rgba(225,224,204,0.66)] sm:text-[0.72rem]">
                Immersive Reading Studio
              </p>
              <h1 className="max-w-[8.5ch] text-[16vw] font-semibold leading-[0.86] tracking-[-0.075em] text-[#E7E0CB] sm:text-[18vw] md:max-w-none md:text-[12.5vw] lg:text-[11vw] xl:text-[10rem]">
                NeuroFocus
              </h1>
            </div>

            <div className="max-w-sm md:col-span-4 md:justify-self-end md:pb-3">
              <p className="text-[0.96rem] leading-[1.18] text-[rgba(225,224,204,0.78)] sm:text-base">
                NeuroFocus pairs deliberate reading with a responsive audio field
                that helps attention settle, memory stay present, and meaning
                arrive with less friction.
              </p>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#experience"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E1E0CC] px-2 py-2 pl-5 text-sm font-semibold text-black transition-all duration-500 hover:gap-3"
                >
                  <span>Enter a session</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0c0e] text-[#E1E0CC] transition-transform duration-500 group-hover:scale-110">
                    <ArrowIcon />
                  </span>
                </a>

                <div className="flex items-center gap-2 pl-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-[rgba(225,224,204,0.56)] sm:pl-0 sm:text-[0.68rem]">
                  <HeadphonesIcon />
                  <span>Best with headphones</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

/* ─── Icons ────────────────────────────────────────────────────── */

function HeadphonesIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" />
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}
