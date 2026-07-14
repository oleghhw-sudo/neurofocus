import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-anchor relative bg-[#1c1412] px-6 pb-18 pt-4 md:px-8 md:pb-24 md:pt-6"
    >
      <div className="section-gradient-deep" />
      <div className="section-grain" />
      <SectionReveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#121212] px-6 py-8 shadow-[0_40px_120px_-72px_rgba(0,0,0,0.82)] ring-1 ring-white/5 md:px-10 md:py-10 lg:px-12 lg:py-12">
          <div className="absolute left-[-8%] top-[8%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(240,215,181,0.14)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute bottom-[6%] right-[-4%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(196,217,209,0.12)_0%,transparent_72%)] blur-3xl" />

          {/* ── Hero: now framed as the first product scene ── */}
          <section className="relative mb-18 grid grid-cols-1 items-start gap-12 lg:mb-20 lg:grid-cols-12 lg:gap-14">
            <div className="pr-0 lg:col-span-7 lg:pr-12">
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/58">
                Session Setup
              </p>
              <h2 className="mb-7 font-serif text-5xl leading-tight tracking-tight text-[#E7E0CB] md:text-7xl">
                Choose your{" "}
                <span className="italic font-light">resonance.</span>
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-[#DEDBC8]/72 md:text-[1.2rem]">
                Sound is the architecture of the mind. Select a state and let
                NeuroFocus shape the tone of attention before the first
                sentence arrives.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-left backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-tertiary shadow-[0_0_18px_rgba(73,101,83,0.42)]" />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#DEDBC8]/50">
                    Active setup
                  </p>
                  <p className="text-sm text-[#DEDBC8]/72">
                    Story mode with ambient voice and a softened noise floor
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <PresetChip label="Morning Focus" meta="12 min" />
                <PresetChip label="Narrative Session" meta="Story +" active />
                <PresetChip label="Deep Study" meta="45 min" />
              </div>
            </div>

            <div className="group relative pb-12 lg:col-span-5 lg:pb-0">
              <div className="absolute inset-6 rounded-[2rem] bg-[radial-gradient(circle,rgba(241,205,162,0.24)_0%,transparent_60%)] blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/12 bg-[#181818] shadow-[0_36px_80px_-42px_rgba(0,0,0,0.72)] transition-transform duration-700 group-hover:scale-[0.985]">
                <Image
                  src="/images/assets/atmosphere-resonance.png"
                  alt="Ethereal abstract lighting"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 max-w-xs rounded-[2rem] border border-white/8 bg-[#f6f1e8] p-6 text-black shadow-[0_30px_70px_-48px_rgba(0,0,0,0.72)] lg:-bottom-6 lg:-left-6">
                <p className="font-serif text-lg italic text-[#5b5e59]">
                  Active Atmosphere
                </p>
                <p className="mt-2 text-sm text-black/70">
                  Light rain over a cedar forest with soft orchestral swells.
                </p>
                <div className="mt-4 flex items-end gap-1.5">
                  <SignalBar height="h-3" />
                  <SignalBar height="h-5" />
                  <SignalBar height="h-8" active />
                  <SignalBar height="h-6" />
                  <SignalBar height="h-4" />
                </div>
              </div>
            </div>
          </section>

          {/* ── Sound Mode Cards ── */}
          <div className="relative z-10 mb-12 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-3">
            <StateCard
              icon={<FocusIcon />}
              title="Focus"
              description="Stable attention for close reading and analytical work, with minimal harmonic change to protect flow."
              label="Analytical preset"
            />
            <StateCard
              icon={<StoryIcon />}
              title="Story"
              description="Narrative immersion with a responsive sound layer that follows the emotional arc of the text."
              label="Current session"
              active
            />
            <StateCard
              icon={<DeepIcon />}
              title="Deep"
              description="A slower, more internal state for reflection, note making, and extended time with one idea."
              label="Reflective preset"
            />
          </div>

          <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DEDBC8]/52">
                AI Layer
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#DEDBC8]/72">
                AI is used to generate session summaries, reflection prompts,
                reading context, semantic notes, adaptive focus
                recommendations, and personalized reading journeys.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/8 bg-white/[0.04] p-8 shadow-[0_28px_72px_-50px_rgba(0,0,0,0.68)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DEDBC8]/52">
                Responsible Use
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#DEDBC8]/72">
                NeuroFocus does not diagnose, treat, or replace professional
                mental health care. It is designed as a digital wellbeing and
                reflective reading tool focused on attention support, cognitive
                rest, and calm reading habits.
              </p>
            </div>
          </div>

          {/* ── Resonance Intensity ── */}
          <div className="w-full rounded-[2.5rem] border border-white/8 bg-white/[0.04] p-8 backdrop-blur-md md:p-10">
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
              <div className="space-y-8">
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#DEDBC8]/50">
                    Mix Depth
                  </p>
                  <h3 className="mb-2 font-serif text-3xl text-[#E7E0CB]">
                    Session Intensity
                  </h3>
                  <p className="text-sm italic text-[#DEDBC8]/64">
                    Adjust how present the sound field should feel.
                  </p>
                </div>
                <div className="py-4">
                  <div className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/12">
                    <div className="h-1 w-[65%] rounded-full bg-[#E1E0CC]" />
                  </div>
                  <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#DEDBC8]/56">
                    <span>Subtle</span>
                    <span className="text-tertiary">Enveloping</span>
                    <span>Absolute</span>
                  </div>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#DEDBC8]/68">
                  The reading surface stays quiet while the audio layer moves
                  from gentle support to full atmospheric framing.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 md:gap-6">
                <TogglePill label="Voice" active />
                <TogglePill label="Ambient" active />
                <TogglePill label="Noise" />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
              <SessionMetric label="Session Length" value="28 min" />
              <SessionMetric label="Voice Mix" value="34%" />
              <SessionMetric label="Noise Floor" value="-12 dB" />
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

/* ─── Toggle Pill (Stitch style — tall capsule) ────────────────── */

function TogglePill({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#DEDBC8]/60">
        {label}
      </span>
      <div
        className={`flex h-24 w-16 flex-col items-center justify-between rounded-full py-4 transition-all duration-300 ${
          active
            ? "bg-[#E1E0CC] shadow-[0_18px_34px_-24px_rgba(0,0,0,0.42)]"
            : "bg-white/6 opacity-75 ring-1 ring-white/12"
        }`}
      >
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            active ? "bg-[#0b0c0e] text-[#E1E0CC]" : "bg-white/10 text-[#E7E0CB]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="5" />
          </svg>
        </div>
        <div
          className={`h-2 w-2 rounded-full ${
            active ? "bg-[#0b0c0e]" : "bg-white/22"
          }`}
        />
      </div>
    </div>
  );
}

function PresetChip({
  label,
  meta,
  active = false,
}: {
  label: string;
  meta: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-full px-4 py-3 transition-all duration-500 ${
        active
          ? "bg-[#E1E0CC] text-black shadow-[0_18px_34px_-24px_rgba(0,0,0,0.52)]"
          : "border border-white/10 bg-white/[0.04] text-[#E7E0CB]"
      }`}
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] opacity-60">
        {meta}
      </p>
      <p className="mt-1 text-sm">{label}</p>
    </div>
  );
}

function SignalBar({
  height,
  active = false,
}: {
  height: string;
  active?: boolean;
}) {
  return (
    <span
      className={`w-1.5 rounded-full ${height} ${
        active ? "bg-[#E1E0CC]" : "bg-white/22"
      }`}
    />
  );
}

function SessionMetric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#DEDBC8]/50">
        {label}
      </p>
      <p className="mt-2 font-serif text-2xl text-[#E7E0CB]">{value}</p>
    </div>
  );
}

/* ─── State Card — rounded-[2.5rem] p-10 per Stitch ───────────── */

function StateCard({
  icon,
  title,
  description,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-start rounded-[2.25rem] p-8 text-left transition-all duration-500 md:p-10 ${
        active
          ? "z-10 scale-[1.02] bg-[#E1E0CC] text-black shadow-[0_34px_90px_-46px_rgba(0,0,0,0.7)]"
          : "border border-white/10 bg-white/[0.04] text-[#E7E0CB] hover:bg-white/[0.07]"
      }`}
    >
      <div
        className={`mb-12 rounded-full p-4 transition-transform duration-500 ${
          active
            ? "bg-black/8 text-black"
            : "bg-white/10 text-[#E1E0CC] group-hover:scale-110"
        }`}
      >
        {icon}
      </div>

      <h3 className="mb-4 font-serif text-3xl">{title}</h3>

      <p
        className={`mb-8 text-sm leading-relaxed ${
          active ? "opacity-72" : "text-[#DEDBC8]/66 opacity-100"
        }`}
      >
        {description}
      </p>

      <div
        className={`mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
          active ? "text-black/50" : "text-[#DEDBC8]/54"
        }`}
      >
        <span>{label}</span>
      </div>
    </div>
  );
}

/* ─── Icons (24px for larger card context) ─────────────────────── */

function FocusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4" /><path d="M12 18v4" /><path d="M2 12h4" /><path d="M18 12h4" />
    </svg>
  );
}

function StoryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <path d="M8 7h6" /><path d="M8 11h4" />
    </svg>
  );
}

function DeepIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  );
}
