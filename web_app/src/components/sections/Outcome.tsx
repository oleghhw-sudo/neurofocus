import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";

export function Outcome() {
  return (
    <section
      id="outcome"
      className="section-anchor relative bg-[#1c1412] px-6 pb-18 pt-4 md:px-8 md:pb-24 md:pt-6"
    >
      <div className="section-gradient-soft" />
      <div className="section-grain" />
      <SectionReveal className="mx-auto max-w-4xl">
        <section className="mb-20 text-center md:text-left">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/56">
            Session Review
          </p>
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#DEDBC8]/38">
            Prototype UI · illustrative session data
          </p>
          <h2 className="mb-6 font-serif text-5xl leading-tight text-[#E7E0CB] md:text-7xl">
            You stayed with the <span className="italic">text.</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#DEDBC8]/70 md:mx-0 md:text-xl">
            You held focus for a sustained period. The noise faded, leaving
            only the rhythm of the words and your own internal reflection.
          </p>
        </section>

        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/8 bg-[#131313] p-10 shadow-[0_36px_90px_-56px_rgba(0,0,0,0.85)] md:col-span-8">
            <div className="relative z-10">
              <span className="text-xs font-medium uppercase tracking-widest text-[#DEDBC8]/54">
                Reading Time
              </span>
              <h3 className="mt-4 font-serif text-6xl text-[#E7E0CB]">
                42 <span className="font-sans text-2xl text-[#DEDBC8]/58">min</span>
              </h3>
            </div>
            <div className="relative z-10 mt-auto pt-16">
              <div className="flex items-center gap-2 text-[#E1E0CC]">
                <SparkleIcon />
                <span className="text-sm font-medium">
                  Stable focus emerged after 14 minutes
                </span>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-gradient-to-tr from-[#f0d7b5]/16 to-transparent blur-3xl" />
          </div>

          <div className="flex flex-col items-center justify-center rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 text-center shadow-[0_28px_72px_-48px_rgba(0,0,0,0.66)] md:col-span-4">
            <WavesIcon />
            <span className="mb-2 mt-4 text-[10px] font-medium uppercase tracking-widest text-[#DEDBC8]/54">
              Session Environment
            </span>
            <div className="font-serif text-2xl text-[#E7E0CB]">Deep Focus</div>
            <p className="mt-2 px-4 text-xs leading-relaxed text-[#DEDBC8]/68">
              Brown noise at 40Hz with spatial awareness
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-[2rem] bg-[#E1E0CC] p-8 text-black shadow-[0_34px_90px_-50px_rgba(0,0,0,0.66)] md:col-span-4">
            <span className="text-[10px] font-medium uppercase tracking-widest opacity-50">
              Attention Quality
            </span>
            <div>
              <div className="font-serif text-5xl italic">94%</div>
              <div className="mt-1 text-xs opacity-70">Minimal drift during the session</div>
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-[2rem] border border-white/8 shadow-[0_30px_72px_-48px_rgba(0,0,0,0.62)] md:col-span-8 md:min-h-[320px]">
            <Image
              src="/images/assets/portrait-focus.png"
              alt="Session reflection"
              fill
              className="object-cover grayscale contrast-125 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          </div>
        </div>

        <section className="mx-auto max-w-2xl rounded-[2rem] border border-white/8 bg-[#111111] px-8 py-12 text-center shadow-[0_36px_90px_-56px_rgba(0,0,0,0.84)] md:px-12 md:py-14">
          <h3 className="mb-12 font-serif text-3xl text-[#E7E0CB]">How does your mind feel?</h3>

          <div className="mb-16 flex flex-wrap justify-center gap-6 md:gap-8">
            <FeedbackButton icon={<DistractingIcon />} label="Distracting" />
            <FeedbackButton icon={<NeutralIcon />} label="Neutral" />
            <FeedbackButton icon={<HelpfulIcon />} label="Helpful" />
          </div>

          {/* CTAs — rounded-xl per Stitch (not pill) */}
          <div className="flex flex-col items-center gap-6">
            <a
              href="#"
              className="rounded-xl bg-[#E1E0CC] px-10 py-4 font-medium text-black shadow-xl transition-all duration-300 hover:bg-[#f0ead8] hover:shadow-2xl active:scale-95"
            >
              Save for later
            </a>
            <a
              href="#"
              className="text-sm text-[#DEDBC8]/62 underline underline-offset-8 decoration-white/20 transition-all hover:decoration-[#E1E0CC]"
            >
              Back to library
            </a>
          </div>
        </section>
      </SectionReveal>
    </section>
  );
}

/* ─── Feedback Button — w-16 h-16 rounded-full per Stitch ─────── */

function FeedbackButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="group flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-105 active:scale-95">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] transition-colors group-hover:bg-white/[0.1]">
        {icon}
      </div>
      <span className="text-[10px] font-medium uppercase tracking-widest text-[#DEDBC8]/58">
        {label}
      </span>
    </button>
  );
}

/* ─── Icons ────────────────────────────────────────────────────── */

function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
    </svg>
  );
}

function WavesIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#E1E0CC]" aria-hidden="true">
      <path d="M2 12h2c1 0 1.5-.5 2-1.5S7 9 8 9s1.5.5 2 1.5S11 12 12 12s1.5-.5 2-1.5S15 9 16 9s1.5.5 2 1.5 1 1.5 2 1.5h2" />
      <path d="M2 16h2c1 0 1.5-.5 2-1.5S7 13 8 13s1.5.5 2 1.5 1 1.5 2 1.5 1.5-.5 2-1.5S15 13 16 13s1.5.5 2 1.5 1 1.5 2 1.5h2" opacity="0.5" />
    </svg>
  );
}

function DistractingIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#DEDBC8]/66 group-hover:text-red-400" aria-hidden="true">
      <path d="M18.36 5.64l-1.41 1.41" /><path d="M7.05 16.95l-1.41 1.41" />
      <path d="M5.64 5.64l1.41 1.41" /><path d="M16.95 16.95l1.41 1.41" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function NeutralIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#DEDBC8]/66 group-hover:text-[#E1E0CC]" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function HelpfulIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#DEDBC8]/66 group-hover:text-[#9fc0ad]" aria-hidden="true">
      <path d="M12 19V5" /><path d="M5 12l7-7 7 7" />
    </svg>
  );
}
