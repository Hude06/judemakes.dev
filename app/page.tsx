import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { ProjectsGrid } from "@/components/site/projects-grid";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-[120%_90%_at_10%_0%] from-primary/20 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-[80%_50%_at_90%_100%] from-cyan-400/15 via-transparent to-transparent" />
      <Navbar />
      <main>
        <Hero />
        <ProjectsGrid />
      </main>
      <Footer />
    </div>
  );
}
