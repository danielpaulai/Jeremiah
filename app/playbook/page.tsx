import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Diagnostic } from "@/components/Diagnostic";
import { MentorMap } from "@/components/MentorMap";
import { Framework } from "@/components/Framework";
import { Ladder } from "@/components/Ladder";
import { Calculator } from "@/components/Calculator";
import { Plan } from "@/components/Plan";
import { Vault } from "@/components/Vault";
import { Mechanics } from "@/components/Mechanics";
import { Edge } from "@/components/Edge";
import { Risk } from "@/components/Risk";
import { Closer, Footer } from "@/components/Closer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Diagnostic />
      <MentorMap />
      <Framework />
      <Ladder />
      <Calculator />
      <Plan />
      <Vault />
      <Mechanics />
      <Edge />
      <Risk />
      <Closer />
      <Footer />
    </main>
  );
}
