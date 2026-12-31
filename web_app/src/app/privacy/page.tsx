import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Data Use",
  description:
    "How NeuroFocus handles waitlist details, reading progress, session preferences, and product usage data.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    url: "/privacy",
    title: "Privacy & Data Use | NeuroFocus",
    description:
      "How NeuroFocus handles waitlist details, reading progress, session preferences, and product usage data.",
  },
  twitter: {
    title: "Privacy & Data Use | NeuroFocus",
    description:
      "How NeuroFocus handles waitlist details, reading progress, session preferences, and product usage data.",
  },
};

export default function PrivacyPage() {
  return (
    <main className="page-atmosphere min-h-screen bg-[#1c1412] px-6 py-12 md:px-8 md:py-16">
      <div className="section-gradient-soft fixed inset-0 -z-10" />
      <div className="section-grain fixed inset-0 -z-10" />

      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-white/8 bg-[#101010] px-8 py-10 shadow-[0_40px_120px_-70px_rgba(0,0,0,0.82)] md:px-12 md:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DEDBC8]/62">
          Privacy
        </p>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-[#E7E0CB] md:text-6xl">
          Privacy & Data Use
        </h1>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#DEDBC8]/72 md:text-lg">
          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">What we collect</h2>
            <p className="mt-3">
              NeuroFocus may collect waitlist or contact email addresses,
              reading progress, session preferences, reflection history, and
              product analytics needed to improve reading sessions and platform
              stability.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">How data is used</h2>
            <p className="mt-3">
              Data is used to run the product, personalize reading journeys,
              generate summaries and reflection prompts, improve adaptive focus
              recommendations, and communicate with users who join the waitlist
              or request access.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">What we do not do</h2>
            <p className="mt-3">
              NeuroFocus does not sell personal data. The product is intended
              for digital wellbeing and reflective reading, not for clinical
              diagnosis or treatment.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#E7E0CB]">Deletion & contact</h2>
            <p className="mt-3">
              Users may request deletion of their stored data and contact the
              team about privacy questions at{" "}
              <a
                href="mailto:privacy@neurofocus.one"
                className="text-[#E7E0CB] underline underline-offset-4"
              >
                privacy@neurofocus.one
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
