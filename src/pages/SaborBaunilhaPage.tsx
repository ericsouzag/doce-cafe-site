import flor from "../assets/sabores/baunilha/baunilha.webp";
import clusterCompleto from "../assets/sabores/baunilha/cluster-completo.webp";
import clusterVagens from "../assets/sabores/baunilha/cluster-vagens.webp";
import folha from "../assets/sabores/baunilha/folha.webp";
import vagemPar from "../assets/sabores/baunilha/vagem-par.webp";
import vagemPrincipal from "../assets/sabores/baunilha/vagem-principal.webp";
import vagemUnica from "../assets/sabores/baunilha/vagem-unica.webp";
import { SaborHero, type FloatingAsset } from "../components/SaborHero";
import { SaborProdutos } from "../components/SaborProdutos";

const FLOATING: FloatingAsset[] = [
  { src: vagemUnica, alt: "", className: "top-[14%] left-[12%] w-14 sm:w-18", depth: 1.2, duration: 5.1, delay: 0.1, rotate: -15 },
  { src: vagemUnica, alt: "", className: "bottom-[16%] right-[10%] w-12 sm:w-16", depth: 1, duration: 6.1, delay: 1, rotate: 20 },

  { src: vagemPar, alt: "", className: "top-[38%] right-[8%] w-20 sm:w-24", depth: 0.7, duration: 7, delay: 0.6, rotate: 10 },
  { src: vagemPar, alt: "", className: "bottom-[32%] left-[8%] w-18 sm:w-22", depth: 0.9, duration: 6.5, delay: 1.3, rotate: -14 },

  { src: clusterVagens, alt: "", className: "top-[16%] right-[4%] w-24 sm:w-28", depth: 0.6, duration: 7.3, delay: 0.4, rotate: 8 },
  { src: clusterCompleto, alt: "", className: "bottom-[20%] left-[4%] w-20 sm:w-24", depth: 0.8, duration: 6.9, delay: 1.5, rotate: -8 },

  { src: flor, alt: "", className: "top-[24%] left-[4%] w-14 sm:w-18", depth: 1.3, duration: 5, delay: 0, rotate: -20 },
  { src: flor, alt: "", className: "bottom-[36%] left-[22%] w-12 sm:w-16", depth: 1.1, duration: 6.3, delay: 1.1, rotate: 24 },

  { src: folha, alt: "", className: "top-[46%] left-[10%] w-14 sm:w-18", depth: 1.4, duration: 4.5, delay: 0.3, rotate: 22 },
  { src: folha, alt: "", className: "top-[10%] right-[12%] w-14 sm:w-18", depth: 1.5, duration: 4.8, delay: 0.8, rotate: -25 },
];

const PRODUTOS_BAUNILHA = [
  { nome: "Bolo de baunilha (exemplo)", preco: "a confirmar" },
  { nome: "Café com baunilha (exemplo)", preco: "a confirmar" },
  { nome: "Mousse de baunilha (exemplo)", preco: "a confirmar" },
  { nome: "Milk-shake de baunilha (exemplo)", preco: "a confirmar" },
];

export function SaborBaunilhaPage() {
  return (
    <>
      <SaborHero
        sabor="Baunilha"
        nomeCientifico="Vanilla planifolia"
        tagline="Suave, aromática e envolvente."
        mainImageSrc={vagemPrincipal}
        mainImageAlt="Ilustração 3D de uma vagem de baunilha com flor e folha"
        floatingAssets={FLOATING}
      />
      <SaborProdutos sabor="Baunilha" tagline="Tudo em baunilha, num só lugar." produtos={PRODUTOS_BAUNILHA} />
    </>
  );
}
