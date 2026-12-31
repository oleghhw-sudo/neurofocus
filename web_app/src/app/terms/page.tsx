import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the NeuroFocus early-stage MVP.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    url: "/terms",
    title: "Terms of Use | NeuroFocus",
    description: "Terms for using the NeuroFocus early-stage MVP.",
  },
  twitter: {
    title: "Terms of Use | NeuroFocus",
    description: "Terms for using the NeuroFocus early-stage MVP.",
  },
};

export default function TermsPage() {
  return (
    <main className="page-atmosphere min-h-screen bg-[#1c1412] px-6 py-12 md:px-8 md:py-16">
      <div className="section-gradient-soft fixed inset-0 -z-10" />
      <div className="section-grain fixed inset-0 -z-10" />

      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-white/8 bg-[#101010] px-8 py-10 shadow-[0_40px_120px_-70px_rgba(0,0,0,0.82)] md:px-12 md:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/62">
          Terms
        </p>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-[#E7E0CB] md:text-6xl">
          Terms of Use
        </h1>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#DEDBC8]/72 md:text-lg">
          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">About NeuroFocus</h2>
            <p className="mt-3">
              NeuroFocus is an early-stage reading, learning, and productivity
              product. The MVP supports immersive reading sessions,
              AI-assisted comprehension and reflection, and responsive audio
              environments.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">Early-stage service</h2>
            <p className="mt-3">
              Features may change, pause, or be removed as the product is
              developed. Access may be limited, and uninterrupted availability
              is not guaranteed during the MVP stage.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">Not medical advice</h2>
            <p className="mt-3">
              NeuroFocus provides reading, learning, productivity, and digital
              wellbeing tools. It does not provide medical advice, diagnose or
              treat medical conditions, or replace advice from a qualified
              healthcare professional.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">Responsible use</h2>
            <p className="mt-3">
              Users are responsible for using the product lawfully and for not
              attempting to disrupt the service, misuse its content, or access
              systems and data without authorization.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">Contact</h2>
            <p className="mt-3">
              Questions about these terms may be sent to{" "}
              <a
                href="mailto:founder@neurofocus.one"
                className="text-[#E7E0CB] underline underline-offset-4"
              >
                founder@neurofocus.one
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
