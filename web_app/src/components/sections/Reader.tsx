import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";

export function Reader() {
  return (
    <section
      id="reader"
      className="section-anchor relative bg-[#1c1412] px-6 pb-18 pt-4 md:px-8 md:pb-24 md:pt-6"
    >
      <div className="section-gradient-deep" />
      <div className="section-grain" />
      <SectionReveal className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#121314] shadow-[0_44px_120px_-60px_rgba(0,0,0,0.82)]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative px-6 py-14 md:col-span-5 md:px-10 md:py-20">
            <div className="absolute inset-y-0 right-0 hidden w-px bg-white/8 md:block" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#DEDBC8]/42">
              Reading Session
            </p>
            <h2 className="mt-6 font-serif text-3xl leading-snug tracking-tight text-[#E7E0CB] md:text-5xl md:leading-[1.08]">
              The Architecture of
              <br />
              Focused Intent
            </h2>
            <p className="mt-4 text-sm text-[#DEDBC8]/54">
              By Julian Thorne &middot; estimated reading time 12 min
            </p>

            <div className="mt-10 max-w-sm space-y-4 text-sm leading-relaxed text-[#DEDBC8]/68">
              <p>
                The interface recedes. Sound remains only as a quiet frame
                around the page.
              </p>
              <p>
                At this point the product stops explaining itself and simply
                supports the act of reading.
              </p>
            </div>
          </div>

          <div className="relative min-h-[280px] md:col-span-7 md:min-h-[400px]">
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#121314] via-[#121314]/35 to-transparent" />
            <Image
              src="/images/assets/curation-01.png"
              alt="Reading environment"
              fill
              className="object-cover opacity-90"
            />
            <div className="absolute bottom-4 right-4 z-20 rounded-full border border-white/10 bg-[#f5efe4] px-4 py-2 text-[10px] tracking-[0.24em] text-black shadow-[0_24px_50px_-34px_rgba(0,0,0,0.66)]">
              ↑ Quiet Layout
            </div>
          </div>
        </div>
        <div className="relative bg-[#191816] px-6 py-16 md:px-10 md:py-24">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.03] to-transparent" />
          <div className="mx-auto max-w-narrow">
            <div className="mb-10 inline-flex items-center gap-4 rounded-full border border-white/8 bg-white/[0.05] px-4 py-3 text-[#DEDBC8]/64">
              <PlayIcon />
              <div className="min-w-[10rem] flex-1">
                <div className="h-1 rounded-pill bg-white/10">
                  <div className="h-1 w-2/5 rounded-pill bg-[#E1E0CC]/70" />
                </div>
              </div>
              <span className="text-xs tabular-nums">
                Session active
              </span>
            </div>

            <div className="space-y-5 text-base leading-[1.8] text-[#DEDBC8]/70 md:text-[17px]">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:text-[#E7E0CB]">
                Intelligence is not the presence of information, but the
                capacity for filter. In an age of digital abundance, the
                curator is the architect of the mind&apos;s inner sanctum. To focus
                is to engage in a sacred act of exclusion — a refusal to be
                moved by the peripheral and the ephemeral.
              </p>
              <p>
                Consider the physical book. It is a closed system. There are no
                hyperlinks to lead you astray, no notifications to shatter the
                fragile glass of deep thought. The &ldquo;Digital Curator&rdquo; seeks to
                replicate this containment, not by retreating from technology,
                but by repurposing its tools to create a vessel for immersion.
              </p>
            </div>

            <h3 className="mt-12 font-serif text-2xl tracking-tight text-[#E7E0CB] md:text-3xl">
              The Vellum Principle
            </h3>

            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#DEDBC8]/70 md:text-[17px]">
              <p>
                In the craft of fine printing, the weight of the paper — the
                tactile tooth of the vellum — signals to the reader that what
                they hold is of value. In the digital realm, this &ldquo;weight&rdquo; is
                communicated through whitespace and tonal layering. By removing
                the harsh lines of the digital grid, we allow the content to
                breathe.
              </p>
            </div>

            <blockquote className="my-12 rounded-[2rem] border border-white/8 bg-white/[0.05] px-8 py-8 shadow-[0_28px_70px_-50px_rgba(0,0,0,0.45)] md:my-16">
              <p className="font-serif text-xl italic leading-relaxed text-[#E7E0CB] md:text-2xl">
                &ldquo;The greatest threat to focus is not distraction, but the
                inability to sit with the weight of a single idea until it
                bears fruit.&rdquo;
              </p>
            </blockquote>

            <div className="space-y-5 text-base leading-[1.8] text-[#DEDBC8]/70 md:text-[17px]">
              <p>
                When we remove the chrome — the buttons, the sidebars, the
                persistent status indicators — we are left with the text and the
                self. This is where the synthesis happens. The reading focus
                mode is not merely a styling choice; it is a neurological
                necessity for the modern intellectual.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

/* ─── Icons ────────────────────────────────────────────────────── */

function PlayIcon() {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E1E0CC] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.45)]">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="ml-0.5 text-black"
        aria-hidden="true"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  );
}
