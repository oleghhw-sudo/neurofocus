import { SectionReveal } from "@/components/SectionReveal";

export function Concept() {
  return (
    <section
      id="concept"
      className="section-anchor relative -mt-10 bg-[#1c1412] px-6 pb-16 pt-6 md:-mt-14 md:px-8 md:pb-20 md:pt-8"
    >
      <div className="section-gradient-deep" />
      <div className="section-grain" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(0,0,0,0.94),rgba(0,0,0,0))]" />
      <SectionReveal className="relative mx-auto max-w-5xl">
        <div className="rounded-[2.5rem] border border-white/8 bg-[#101010] px-8 py-10 shadow-[0_40px_120px_-70px_rgba(0,0,0,0.82)] md:px-12 md:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/62">
                What Is NeuroFocus?
              </p>
              <h2 className="mt-6 font-serif text-3xl leading-snug tracking-tight text-[#E7E0CB] md:text-5xl md:leading-[1.08]">
                A sanctuary for
                <br />
                your attention.
              </h2>

              <div className="mt-10 space-y-6 text-base leading-relaxed text-[#DEDBC8]/72 md:text-lg md:leading-relaxed">
                <p>
                  NeuroFocus is an early-stage AI technology startup based in
                  Kyiv, Ukraine.
                </p>
                <p>
                  NeuroFocus is an AI-powered immersive reading and digital
                  wellbeing platform that helps users rebuild deep attention
                  through guided reading sessions, adaptive audio, reflection
                  prompts, summaries, and progress tracking.
                </p>
                <p>
                  It is designed to make reading calmer, deeper, and more
                  reflective, especially for people whose focus has been
                  fragmented by constant notifications, multitasking, and
                  digital overload.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8">
              <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] px-7 py-7 shadow-[0_26px_60px_-44px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#DEDBC8]/58">
                  Who It Is For
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#DEDBC8]/72 md:text-lg">
                  Designed for readers, students, knowledge workers, and people
                  experiencing digital overload who want calmer, deeper, more
                  reflective reading sessions.
                </p>
              </div>

              <blockquote className="rounded-[2rem] bg-[#E1E0CC] px-7 py-8 text-black shadow-[0_28px_70px_-50px_rgba(0,0,0,0.45)]">
                <p className="font-serif text-xl italic leading-relaxed md:text-2xl md:leading-relaxed">
                  &ldquo;The goal is not to read more, but to understand more
                  deeply.&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
