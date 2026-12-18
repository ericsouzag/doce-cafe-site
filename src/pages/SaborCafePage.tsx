import ceresjaUnica from "../assets/sabores/cafe/cereja-unica.webp";
import clusterCerejas from "../assets/sabores/cafe/cluster-cerejas.webp";
import clusterGraos from "../assets/sabores/cafe/clauster-graos.webp";
import florAberta from "../assets/sabores/cafe/flor-aberta.webp";
import folha from "../assets/sabores/cafe/folha.webp";
import graoPar from "../assets/sabores/cafe/grao-par.webp";
import graoPrincipal from "../assets/sabores/cafe/grao-principal.webp";
import ramoPrincipal from "../assets/sabores/cafe/ramo-principal.webp";
import { SaborHero, type FloatingAsset } from "../components/SaborHero";
import { SaborProdutos } from "../components/SaborProdutos";

// Posições são um primeiro arranjo visual, espalhado pela seção inteira —
// cada ilustração reaproveitada mais de uma vez em tamanhos/ângulos
// diferentes, seguindo o padrão das páginas de sabor de referência.
const FLOATING: FloatingAsset[] = [
  { src: graoPar, alt: "", className: "top-[14%] left-[16%] w-16 sm:w-20", depth: 1.3, duration: 5, delay: 0, rotate: -12 },
  { src: graoPar, alt: "", className: "bottom-[16%] right-[14%] w-14 sm:w-18", depth: 1.1, duration: 6.5, delay: 1.1, rotate: 18 },

  { src: clusterGraos, alt: "", className: "top-[36%] right-[8%] w-24 sm:w-28", depth: 0.6, duration: 7.5, delay: 0.6, rotate: 6 },
  { src: clusterGraos, alt: "", className: "bottom-[34%] left-[22%] w-20 sm:w-24", depth: 0.7, duration: 7.2, delay: 1, rotate: 22 },

  { src: ceresjaUnica, alt: "", className: "top-[24%] left-[4%] w-14 sm:w-18", depth: 0.9, duration: 6, delay: 0.3, rotate: 25 },
  { src: ceresjaUnica, alt: "", className: "top-[48%] right-[22%] w-12 sm:w-16", depth: 1.1, duration: 5.8, delay: 0.1, rotate: -15 },

  { src: clusterCerejas, alt: "", className: "bottom-[22%] left-[10%] w-20 sm:w-24", depth: 0.8, duration: 6.8, delay: 1.3, rotate: -10 },

  { src: ramoPrincipal, alt: "", className: "top-[6%] right-[4%] w-24 sm:w-28", depth: 1, duration: 5.5, delay: 0.5, rotate: -8 },

  { src: florAberta, alt: "", className: "top-[22%] right-[10%] w-12 sm:w-16", depth: 1.2, duration: 7, delay: 0.9, rotate: 40 },
  { src: florAberta, alt: "", className: "bottom-[12%] right-[34%] w-10 sm:w-14", depth: 1.1, duration: 6.2, delay: 1.5, rotate: 18 },

  { src: folha, alt: "", className: "top-[44%] left-[8%] w-14 sm:w-18", depth: 1.4, duration: 4.5, delay: 0.2, rotate: 10 },
  { src: folha, alt: "", className: "bottom-[28%] right-[6%] w-12 sm:w-16", depth: 1.5, duration: 4.8, delay: 0.7, rotate: -20 },
];

const PRODUTOS_CAFE = [
  { nome: "Café especial em grãos (exemplo)", preco: "a confirmar" },
  { nome: "Café com calda de caramelo (exemplo)", preco: "a confirmar" },
  { nome: "Bombom de café (exemplo)", preco: "a confirmar" },
  { nome: "Bolo de café (exemplo)", preco: "a confirmar" },
];

export function SaborCafePage() {
  return (
    <>
      <SaborHero
        sabor="Café"
        nomeCientifico="Coffea arabica"
        tagline="Torrado, intenso e cheio de personalidade."
        mainImageSrc={graoPrincipal}
        mainImageAlt="Ilustração 3D de um monte de grãos de café torrados"
        floatingAssets={FLOATING}
      />
      <SaborProdutos sabor="Café" tagline="Tudo em café, num só lugar." produtos={PRODUTOS_CAFE} />
    </>
  );
}
