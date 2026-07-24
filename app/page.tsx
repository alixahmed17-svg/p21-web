import Hero from "@/components/Hero";
import EraSection from "@/components/EraSection";
import TimelineSpine from "@/components/TimelineSpine";
import Footer from "@/components/Footer";
import { eras } from "@/data/eras";

export default function Home() {
  return (
    <main className="relative">
      <TimelineSpine />
      <Hero />
      {eras.map((era, i) => (
        <EraSection key={era.id} era={era} index={i} />
      ))}
      <Footer />
    </main>
  );
}
