import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";

export function Library() {
  return (
    <section
      id="library"
      className="section-anchor relative bg-[#1c1412] px-6 pb-28 pt-4 md:px-8 md:pb-36 md:pt-6"
    >
      <div className="section-gradient-soft" />
      <div className="section-grain" />
      <SectionReveal className="mx-auto max-w-[1440px]">
        <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative w-full lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/8 shadow-[0_36px_84px_-40px_rgba(0,0,0,0.58)] transition-transform duration-700 hover:scale-[1.01]">
              <Image
                src="/images/assets/library-featured.png"
                alt="The Architecture of Silence"
                fill
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(28,20,18,0.14)_78%,rgba(28,20,18,0.42)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,18,0.08),transparent_22%,transparent_74%,rgba(28,20,18,0.34)),linear-gradient(90deg,rgba(28,20,18,0.14),transparent_18%,transparent_82%,rgba(28,20,18,0.18))]" />
            </div>
            <div className="absolute bottom-5 right-4 hidden max-w-xs rounded-[1.75rem] border border-white/8 bg-[#f5efe4]/96 p-7 text-black shadow-[0_30px_70px_-48px_rgba(0,0,0,0.7)] backdrop-blur-sm md:block lg:right-6">
              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black/42">
                    Last Read
                  </p>
                  <p className="font-serif text-lg italic text-black/72">
                    Yesterday at 11:45 PM
                  </p>
                </div>
                <div className="pt-4">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black/42">
                    Total Duration
                  </p>
                  <p className="font-serif text-lg italic text-black/72">
                    12 Hours 42 Minutes
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex w-full flex-col justify-center lg:col-span-7 lg:mt-0">
            <div className="max-w-2xl">
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/56">
                Reading Library
              </p>
              <div className="mb-6 flex flex-wrap gap-3">
                <LibraryTab label="Library" />
                <LibraryTab label="Collections" active />
                <LibraryTab label="Imports" />
              </div>
              <h2 className="mb-8 font-serif text-5xl font-bold leading-[1.05] tracking-tight text-[#E7E0CB] md:text-7xl">
                The Architecture of Silence
              </h2>
              <div className="mb-12 flex items-center gap-4">
                <p className="font-serif text-xl italic text-[#DEDBC8]/68">
                  by Julian V. Sterling
                </p>
              </div>
              <div className="mb-12 space-y-6 text-lg leading-relaxed text-[#DEDBC8]/70">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:text-[#E7E0CB]">
                  In an age of perpetual noise, Sterling explores the cognitive
                  necessity of quiet spaces. This work serves as both a scientific
                  inquiry and a poetic manifesto for the modern mind seeking refuge.
                </p>
                <p>
                  Exploring the neurological impact of sensory deprivation, Sterling
                  argues that silence is not the absence of sound, but the presence
                  of focus.
                </p>
              </div>
              <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)] md:flex-row">
                <div>
                  <p className="mb-1 text-sm font-medium text-[#DEDBC8]/58">
                    Resume current session
                  </p>
                  <p className="font-serif text-xl italic text-[#E7E0CB]">
                    Chapter 04: The Labyrinth of Echoes
                  </p>
                </div>
                <a
                  href="#"
                  className="flex items-center gap-3 whitespace-nowrap rounded-xl bg-[#E1E0CC] px-10 py-5 text-sm font-medium uppercase tracking-widest text-black shadow-md transition-all duration-500 hover:bg-[#f1ead7]"
                >
                  Continue Reading
                  <span className="text-sm">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-8 md:col-span-8">
            <h3 className="mb-12 font-serif text-3xl font-bold text-[#E7E0CB]">
              Chapter Manuscripts
            </h3>
            <div className="rounded-[2rem] border border-white/8 bg-[#121212] px-5 py-2 shadow-[0_34px_84px_-58px_rgba(0,0,0,0.82)] md:px-6">
              <ChapterRow number="01" title="Initial Descent into Quiet" description="An introduction to neuro-auditory processing." duration="24 min" />
              <ChapterRow number="02" title="The Biology of Stillness" description="Cellular responses to ambient noise reduction." duration="42 min" />
              <ChapterRow number="03" title="Synchronizing the Waves" description="Currently in progress · 65% complete" duration="18 min" active />
              <ChapterRow number="04" title="The Labyrinth of Echoes" description="How the brain creates sound in the absence of input." duration="31 min" locked />
            </div>

            <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)] md:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#DEDBC8]/50">
                Recent Annotation
              </p>
              <div className="mt-5 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <p className="font-serif text-2xl leading-relaxed text-[#E7E0CB] md:text-[2rem]">
                  “Silence is not the absence of sound, but the presence of
                  focus.”
                </p>
                <p className="text-sm leading-relaxed text-[#DEDBC8]/68 md:text-base">
                  Latest note: connect sensory reduction with sustained
                  attention in digital reading rituals, especially during
                  longer reflective sessions.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8 md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#DEDBC8]/38">
              Prototype UI · illustrative data
            </p>
            <div className="rounded-[2rem] bg-[#E1E0CC] p-10 text-black shadow-[0_36px_86px_-50px_rgba(0,0,0,0.66)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-6 text-on-primary" aria-hidden="true">
                <path d="M3 3v18h18" /><path d="M7 16l4-8 4 4 4-8" />
              </svg>
              <h4 className="mb-4 font-serif text-2xl font-bold">Attention Depth</h4>
              <p className="mb-8 text-sm leading-relaxed opacity-70">
                During your last session, this chapter held an estimated attention
                depth of 88%.
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
                <div className="h-full w-[88%] bg-[#0b0c0e]" />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-10 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)]">
              <h4 className="mb-6 font-serif text-2xl font-bold text-[#E7E0CB]">
                Reading Context
              </h4>
              <div className="space-y-6">
                <ContextRow label="Vocabulary Level" value="Advanced" />
                <ContextRow label="Annotated Notes" value="12 Items" />
                <ContextRow label="Global Popularity" value="Top 5%" last />
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/8 shadow-[0_30px_72px_-48px_rgba(0,0,0,0.6)]">
              <div className="relative aspect-square">
                <Image
                  src="/images/assets/library-secondary.png"
                  alt="The Sound of Solitude"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_54%,rgba(28,20,18,0.16)_76%,rgba(28,20,18,0.44)_100%)]" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#171110]/84 via-[#171110]/18 to-transparent p-8">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#E7E0CB]/62">
                  Suggested Pairing
                </p>
                <h5 className="font-serif text-xl font-bold text-[#E7E0CB]">
                  The Sound of Solitude
                </h5>
                <p className="mt-2 text-sm italic text-[#DEDBC8]/78">
                  Open the paired soundscape for this title.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

/* ─── Chapter Row ──────────────────────────────────────────────── */

function ChapterRow({
  number,
  title,
  description,
  duration,
  active = false,
  locked = false,
}: {
  number: string;
  title: string;
  description: string;
  duration: string;
  active?: boolean;
  locked?: boolean;
}) {
  return (
    <div
      className={`group flex cursor-pointer items-center justify-between px-2 py-7 transition-colors md:px-3 ${
        active
          ? "rounded-[1.5rem] bg-white/[0.08]"
          : "hover:rounded-[1.5rem] hover:bg-white/[0.04]"
      }`}
    >
      <div className="min-w-0 flex items-center gap-5 md:gap-8">
        <span
          className={`font-serif text-2xl italic ${
            active
              ? "text-[#E1E0CC]"
              : "text-white/28 group-hover:text-[#E1E0CC]"
          } transition-colors`}
        >
          {number}
        </span>
        <div className="min-w-0">
          <h4
            className={`mb-1 font-serif text-lg font-semibold md:text-xl ${
              active ? "text-[#E7E0CB]" : "text-[#E7E0CB]"
            }`}
          >
            {title}
          </h4>
          <p
            className={`max-w-[18rem] text-sm text-[#DEDBC8]/64 ${
              active ? "italic" : ""
            }`}
          >
            {description}
          </p>
        </div>
      </div>
      <div className="ml-4 flex shrink-0 items-center gap-6 md:gap-12">
        <div className="hidden text-right sm:block">
          <p
            className={`text-[10px] font-bold uppercase tracking-widest ${
              active ? "text-[#E1E0CC]" : "text-white/28"
            }`}
          >
            {active ? "Remaining" : "Read time"}
          </p>
          <p
            className={`text-sm font-medium ${
              active ? "text-[#E7E0CB]" : "text-[#DEDBC8]/72"
            }`}
          >
            {duration}
          </p>
        </div>
        {locked && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/28 opacity-30 transition-opacity group-hover:opacity-100" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        )}
      </div>
    </div>
  );
}

/* ─── Context Row ──────────────────────────────────────────────── */

function ContextRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div className={`flex items-end justify-between ${last ? "" : "pb-4"}`}>
      <span className="text-xs font-bold uppercase tracking-widest text-[#DEDBC8]/52">
        {label}
      </span>
      <span className="font-serif text-lg italic text-[#E7E0CB]">{value}</span>
    </div>
  );
}

function LibraryTab({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-full px-4 py-2 text-sm transition-all duration-500 ${
        active
          ? "bg-[#E1E0CC] text-black"
          : "border border-white/10 bg-white/[0.04] text-[#DEDBC8]/64"
      }`}
    >
      {label}
    </div>
  );
}
