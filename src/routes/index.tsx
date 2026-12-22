import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { About, Contact, Experience } from "../components/Sections";
import { Cofre } from "../components/Cofre";
import { Gallery } from "../components/Gallery";
import { Muevy } from "../components/Muevy";
import { Numbers } from "../components/Numbers";
import { Sportsbook } from "../components/Sportsbook";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Cofre />
      <Sportsbook />
      <Muevy />
      <Gallery />
      <Experience />
      <Numbers />
      <About />
      <Contact />
    </>
  );
}
