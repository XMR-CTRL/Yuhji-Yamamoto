import { Hero } from "@/sections/hero";
import { LoreTimeline } from "@/sections/lore-timeline";
import { Factions } from "@/sections/factions";
import { Footer } from "@/sections/footer";
import { Navigation } from "@/components/navigation";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="relative flex min-h-screen w-full flex-col">
        <Hero />
        <LoreTimeline />
        <Factions />
        <Footer />
      </main>
    </>
  );
}
