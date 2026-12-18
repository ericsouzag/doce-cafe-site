import clusterGrande from "../assets/sabores/canela/cluster-grande.webp";
import clusterGrandeCompleto from "../assets/sabores/canela/cluster-grande-completo.webp";
import doisPaus from "../assets/sabores/canela/dois-paus.webp";
import doisPausV2 from "../assets/sabores/canela/dois-paus-v2.webp";
import feixePrincipal from "../assets/sabores/canela/feixe-principal.webp";
import florBotao from "../assets/sabores/canela/flor-botao.webp";
import flor from "../assets/sabores/canela/flor.webp";
import folha from "../assets/sabores/canela/folha.webp";
import pauUnico from "../assets/sabores/canela/pau-unico.webp";
import pauUnicoV2 from "../assets/sabores/canela/pau-unico-v2.webp";
import { SaborHero, type FloatingAsset } from "../components/SaborHero";
import { SaborProdutos } from "../components/SaborProdutos";

const FLOATING: FloatingAsset[] = [
  { src: pauUnico, alt: "", className: "top-[14%] left-[12%] w-20 sm:w-24", depth: 1.1, duration: 5.3, delay: 0.2, rotate: -12 },
  { src: pauUnicoV2, alt: "", className: "bottom-[16%] right-[10%] w-18 sm:w-22", depth: 1, duration: 6, delay: 1, rotate: 16 },

  { src: doisPaus, alt: "", className: "top-[38%] right-[8%] w-22 sm:w-26", depth: 0.7, duration: 7, delay: 0.6, rotate: 10 },
  { src: doisPausV2, alt: "", className: "bottom-[30%] left-[8%] w-20 sm:w-24", depth: 0.9, duration: 6.5, delay: 1.3, rotate: -14 },

  { src: clusterGrande, alt: "", className: "top-[16%] right-[4%] w-24 sm:w-28", depth: 0.6, duration: 7.3, delay: 0.4, rotate: 8 },
  { src: clusterGrandeCompleto, alt: "", className: "bottom-[20%] left-[4%] w-24 sm:w-28", depth: 0.8, duration: 6.9, delay: 1.5, rotate: -8 },

  { src: florBotao, alt: "", className: "top-[8%] left-[4%] w-16 sm:w-20", depth: 1.3, duration: 5, delay: 0, rotate: -15 },
  { src: flor, alt: "", className: "bottom-[36%] left-[22%] w-12 sm:w-16", depth: 1.1, duration: 6.3, delay: 1.1, rotate: 20 },

  { src: folha, alt: "", className: "top-[46%] left-[10%] w-14 sm:w-18", depth: 1.4, duration: 4.5, delay: 0.3, rotate: 22 },
  { src: folha, alt: "", className: "top-[10%] right-[12%] w-14 sm:w-18", depth: 1.5, duration: 4.8, delay: 0.8, rotate: -25 },
];

const PRODUTOS_CANELA = [
  { nome: "Café com canela (exemplo)", preco: "a confirmar" },
  { nome: "Bolo de canela (exemplo)", preco: "a confirmar" },
  { nome: "Rolinho de canela (exemplo)", preco: "a confirmar" },
  { nome: "Chá de canela (exemplo)", preco: "a confirmar" },
];

export function SaborCanelaPage() {
  return (
    <>
      <SaborHero
        sabor="Canela"
        nomeCientifico="Cinnamomum verum"
        tagline="Quentinha, aconchegante e marcante."
        mainImageSrc={feixePrincipal}
        mainImageAlt="Ilustração 3D de um feixe de paus de canela com folha"
        floatingAssets={FLOATING}
      />
      <SaborProdutos sabor="Canela" tagline="Tudo em canela, num só lugar." produtos={PRODUTOS_CANELA} />
    </>
  );
}
