import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Pipeline from "@/components/sections/Pipeline";
import Showcase from "@/components/sections/Showcase";
import Roadmap from "@/components/sections/Roadmap";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent">
      <Navbar />
      <Hero />
      <Pipeline />
      <Showcase />
      <Roadmap />
      <Contact />
    </main>
  );
}
