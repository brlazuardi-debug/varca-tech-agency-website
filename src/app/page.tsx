import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";

export const revalidate = 300;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Services />
        <Portfolio />
        <Stats />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
