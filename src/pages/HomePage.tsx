import { Contato } from "../components/Contato";
import { Destaques } from "../components/Destaques";
import { Essencia } from "../components/Essencia";
import { Experiencia } from "../components/Experiencia";
import { ProvaSocial } from "../components/ProvaSocial";
import { Sabores } from "../components/Sabores";
import { Universo } from "../components/Universo";
import { VisiteNos } from "../components/VisiteNos";
import { Hero } from "../components/Hero";

export function HomePage() {
  return (
    <>
      <Hero />
      <Essencia />
      <Universo />
      <Sabores />
      <Experiencia />
      <Destaques />
      <ProvaSocial />
      <VisiteNos />
      <Contato />
    </>
  );
}
