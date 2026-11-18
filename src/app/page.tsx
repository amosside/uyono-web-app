
import Hero from "@/components/home/Hero";
import SubjectTiles from "@/components/home/SubjectTiles";
import HowItWorks from "@/components/home/HowItWorks";
import PathCards from "@/components/home/PathCards";

export default function Home() {
  return (
    <div className="bg-white">
    <Hero />
    <SubjectTiles />
    <HowItWorks />
    <PathCards />
  </div>
  );
}
