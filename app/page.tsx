import { Hero } from "@/components/hero";
import { ProofBar } from "@/components/proof-bar";
import { Work } from "@/components/work";
import { Services } from "@/components/services";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <main id="main-content" className="w-full max-w-full overflow-x-hidden">
      <Hero />
      <ProofBar />
      <Work />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
