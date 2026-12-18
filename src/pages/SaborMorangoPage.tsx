import clusterGrande from "../assets/sabores/morango/cluster-grande.webp";
import florAberta from "../assets/sabores/morango/flor-aberta.webp";
import folha from "../assets/sabores/morango/folha.webp";
import morangoCortado from "../assets/sabores/morango/morango-cortado.webp";
import morangoPrincipal from "../assets/sabores/morango/morango-principal.webp";
import morangoUnico from "../assets/sabores/morango/morango.webp";
import { SaborHero, type FloatingAsset } from "../components/SaborHero";
import { SaborProdutos } from "../components/SaborProdutos";

const FLOATING: FloatingAsset[] = [
  { src: morangoUnico, alt: "", className: "top-[12%] left-[14%] w-16 sm:w-20", depth: 1.2, duration: 5.2, delay: 0.2, rotate: -10 },
  { src: morangoUnico, alt: "", className: "bottom-[18%] right-[12%] w-14 sm:w-18", depth: 1, duration: 6, delay: 1, rotate: 15 },

  { src: morangoCortado, alt: "", className: "top-[40%] right-[8%] w-20 sm:w-24", depth: 0.7, duration: 7, delay: 0.5, rotate: 8 },
  { src: morangoCortado, alt: "", className: "bottom-[30%] left-[10%] w-16 sm:w-20", depth: 0.9, duration: 6.4, delay: 1.2, rotate: -18 },

  { src: clusterGrande, alt: "", className: "top-[20%] right-[24%] w-24 sm:w-28", depth: 0.6, duration: 7.4, delay: 0.7, rotate: 6 },
  { src: clusterGrande, alt: "", className: "bottom-[14%] right-[32%] w-20 sm:w-24", depth: 0.8, duration: 6.8, delay: 1.4, rotate: -12 },

  { src: florAberta, alt: "", className: "top-[24%] left-[4%] w-12 sm:w-16", depth: 1.3, duration: 5, delay: 0, rotate: -20 },
  { src: florAberta, alt: "", className: "bottom-[34%] left-[24%] w-10 sm:w-14", depth: 1.1, duration: 6.2, delay: 1.1, rotate: 22 },

  { src: folha, alt: "", className: "top-[46%] left-[8%] w-14 sm:w-18", depth: 1.4, duration: 4.6, delay: 0.3, rotate: 25 },
  { src: folha, alt: "", className: "top-[10%] right-[10%] w-14 sm:w-18", depth: 1.5, duration: 4.9, delay: 0.8, rotate: -30 },
];

const PRODUTOS_MORANGO = [
  { nome: "Morangos com chocolate (exemplo)", preco: "a confirmar" },
  { nome: "Naked cake de morango (exemplo)", preco: "a confirmar" },
  { nome: "Taça de morango (exemplo)", preco: "a confirmar" },
  { nome: "Suco de morango (exemplo)", preco: "a confirmar" },
];

export function SaborMorangoPage() {
  return (
    <>
      <SaborHero
        sabor="Morango"
        nomeCientifico="Fragaria × ananassa"
        tagline="Doce, vermelho e cheio de frescor."
        mainImageSrc={morangoPrincipal}
        mainImageAlt="Ilustração 3D de um morango com folhas"
        floatingAssets={FLOATING}
      />
      <SaborProdutos sabor="Morango" tagline="Tudo em morango, num só lugar." produtos={PRODUTOS_MORANGO} />
    </>
  );
}
