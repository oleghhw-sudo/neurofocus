import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Experience } from "@/components/sections/Experience";
import { Reader } from "@/components/sections/Reader";
import { Outcome } from "@/components/sections/Outcome";
import { Library } from "@/components/sections/Library";
import { Closing } from "@/components/sections/Closing";
import { FloatingRail } from "@/components/FloatingRail";

export default function Home() {
  return (
    <main className="page-atmosphere pb-32 md:pb-36">
      <FloatingRail />
      <Hero />
      <Concept />
      <Experience />
      <Reader />
      <Outcome />
      <Library />
      <Closing />
    </main>
  );
}
