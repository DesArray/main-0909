import { EducationGraph } from "@/components/education-graph/EducationGraph";
import { HeroSection } from "@/components/education-graph/HeroSection";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1500px] space-y-8 px-4 py-6 md:px-8 md:py-10">
      <HeroSection />
      <EducationGraph />
    </main>
  );
}
