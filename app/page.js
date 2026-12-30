import PointerReact from "@/components/PointerReact";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Work from "@/components/Work";
import DoomsdayTeaser from "@/components/doomsday/Teaser";
import About from "@/components/About";
import Craft from "@/components/Craft";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <PointerReact />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <DoomsdayTeaser />
        <About />
        <Craft />
        <Contact />
      </main>
    </>
  );
}
