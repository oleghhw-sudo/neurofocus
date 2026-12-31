import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";

export function Closing() {
  return (
    <section
      id="closing"
      className="section-anchor relative overflow-hidden bg-[#1c1412] px-6 pb-28 pt-6 md:px-8 md:pb-32 md:pt-8"
    >
      <div className="section-gradient-soft" />
      <div className="section-grain" />
      <div className="absolute left-[-4%] top-[22%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(223,214,198,0.16)_0%,transparent_72%)] blur-3xl" />
      <div className="absolute bottom-[10%] right-[-5%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(196,217,209,0.14)_0%,transparent_72%)] blur-3xl" />

      <SectionReveal className="mx-auto max-w-4xl text-center">
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/54">
          Early Access
        </p>
        <h2 className="font-serif text-5xl font-light leading-[1.1] tracking-tight text-[#E7E0CB] md:text-7xl lg:text-8xl">
          The journey continues
          <br />
          <span className="italic text-[#f1e6cd]">in silence.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#DEDBC8]/68 md:text-xl">
          We are shaping NeuroFocus with a small group of early readers.
          Leave your email to hear when the next access window opens.
        </p>

        <div className="mx-auto mt-12 flex w-full max-w-2xl flex-col items-center gap-0 rounded-[2rem] border border-white/8 bg-[#111111] p-3 shadow-[0_36px_90px_-56px_rgba(0,0,0,0.84)] md:flex-row">
          <input
            type="email"
            placeholder="your@intellect.com"
            className="w-full bg-transparent px-6 py-5 text-lg text-[#E7E0CB] placeholder:text-white/26 focus:outline-none focus:ring-0"
            readOnly
          />
          <button className="w-full whitespace-nowrap rounded-[1.2rem] bg-[#E1E0CC] px-10 py-5 text-sm font-medium uppercase tracking-widest text-black transition-all duration-500 hover:bg-[#f0ead8] md:w-auto">
            Request Access
          </button>
        </div>

        <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.25em] text-[#DEDBC8]/42">
          Limited Entry &middot; Curated Access
        </p>

        <div className="mx-auto mt-8 flex max-w-xs flex-wrap items-center justify-center gap-6 md:gap-8">
          <FeatureIcon label="Reading" />
          <FeatureIcon label="Progress" />
          <FeatureIcon label="Annotate" />
          <FeatureIcon label="Focus" />
        </div>

        <p className="mx-auto mt-12 max-w-md font-serif text-lg italic text-[#DEDBC8]/62">
          &ldquo;The quiet mind is the fertile mind.&rdquo;
        </p>

        <div
          id="contact"
          className="mx-auto mt-12 grid w-full max-w-4xl gap-6 text-left md:grid-cols-2"
        >
          <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DEDBC8]/52">
              Founder / Team
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#DEDBC8]/72">
              NeuroFocus is an independent early-stage technology startup based
              in Kyiv, Ukraine.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
              <div>
                <p className="font-serif text-xl text-[#E7E0CB]">
                  Oleh Khukhashvili
                </p>
                <p className="mt-1 text-sm text-[#DEDBC8]/58">
                  Co-Founder &amp; CEO
                </p>
              </div>
            </div>
            <p className="mt-6 text-base leading-relaxed text-[#DEDBC8]/72">
              We are building an AI-powered immersive reading platform for
              adults, combining adaptive reading, AI-assisted comprehension,
              reflection, and responsive audio environments.
            </p>
            <p className="mt-6 text-base leading-relaxed text-[#DEDBC8]/72">
              For partnerships, pilots, grants and startup programs:
            </p>
            <a
              href="mailto:founder@neurofocus.one"
              className="mt-4 inline-block font-serif text-xl italic text-[#E7E0CB] underline underline-offset-4"
            >
              founder@neurofocus.one
            </a>
          </div>

          <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DEDBC8]/52">
              Data & Privacy
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#DEDBC8]/72">
              NeuroFocus may collect waitlist email, reading progress, session
              preferences, and product usage signals needed to improve the
              platform. We do not sell personal data, and users can request
              deletion of stored data.
            </p>
            <a
              href="mailto:privacy@neurofocus.one"
              className="mt-4 inline-block font-serif text-xl italic text-[#E7E0CB] underline underline-offset-4"
            >
              privacy@neurofocus.one
            </a>
          </div>
        </div>

        <footer className="mx-auto mt-14 w-full max-w-4xl border-t border-white/8 pt-10 text-left">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="text-sm leading-relaxed text-[#DEDBC8]/60">
              <p className="font-serif text-2xl text-[#E7E0CB]">NeuroFocus</p>
              <p className="mt-2">AI-powered immersive reading platform</p>
              <p>Kyiv, Ukraine</p>
              <a
                href="https://neurofocus.one"
                className="transition-colors hover:text-[#E1E0CC]"
              >
                neurofocus.one
              </a>
              <a
                href="mailto:founder@neurofocus.one"
                className="mt-2 block transition-colors hover:text-[#E1E0CC]"
              >
                founder@neurofocus.one
              </a>
            </div>
            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#DEDBC8]/56 md:justify-end"
            >
              <Link href="/#concept" className="transition-colors hover:text-[#E1E0CC]">About</Link>
              <Link href="/privacy" className="transition-colors hover:text-[#E1E0CC]">Privacy</Link>
              <Link href="/terms" className="transition-colors hover:text-[#E1E0CC]">Terms</Link>
              <Link href="/#contact" className="transition-colors hover:text-[#E1E0CC]">Contact</Link>
            </nav>
          </div>
        </footer>
      </SectionReveal>
    </section>
  );
}

/* ─── Feature Icon ─────────────────────────────────────────────── */

function FeatureIcon({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#DEDBC8]/62" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
        </svg>
      </div>
      <span className="text-[9px] font-medium uppercase tracking-widest text-[#DEDBC8]/50">
        {label}
      </span>
    </div>
  );
}
