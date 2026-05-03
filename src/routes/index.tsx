import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { CursorGlow } from "@/components/CursorGlow";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Yashika Khandelwal — Fullstack Developer & Creative Engineer" },
      {
        name: "description",
        content:
          "Independent fullstack developer crafting performant, beautifully animated web products. React, Next.js, Three.js, Rust, and the cloud.",
      },
      { property: "og:title", content: "Yashika Khandelwal — Fullstack Developer" },
      { property: "og:description", content: "Crafting digital experiences that breathe." },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
    </div>
  );
}
