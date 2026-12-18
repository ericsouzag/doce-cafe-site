import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import baunilhaThumb from "../assets/sabores/baunilha/vagem-principal.webp";
import cafeThumb from "../assets/sabores/cafe/grao-principal.webp";
import canelaThumb from "../assets/sabores/canela/feixe-principal.webp";
import morangoThumb from "../assets/sabores/morango/morango-principal.webp";

const SABORES = [
  { nome: "Café", href: "/sabores/cafe", imagem: cafeThumb },
  { nome: "Morango", href: "/sabores/morango", imagem: morangoThumb },
  { nome: "Baunilha", href: "/sabores/baunilha", imagem: baunilhaThumb },
  { nome: "Canela", href: "/sabores/canela", imagem: canelaThumb },
];

export function Sabores() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="sabores" aria-labelledby="sabores-titulo" className="bg-creme px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-canela uppercase">Escolha seu sabor</p>
        <h2 id="sabores-titulo" className="font-heading text-3xl italic leading-tight text-cafe sm:text-4xl">
          Cada sabor, uma linha completa.
        </h2>
        <p className="mt-4 text-sm italic text-grafite/50">
          Explore os sabores que inspiram nossa confeitaria.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {SABORES.map((sabor) => (
            <motion.div key={sabor.nome} whileHover={reduceMotion ? undefined : { y: -6 }} transition={{ duration: 0.3 }}>
              <Link
                to={sabor.href}
                className="group flex h-full flex-col items-center justify-center gap-4 rounded-2xl bg-rose/15 px-4 py-10 transition-colors hover:bg-rose/25"
              >
                <img src={sabor.imagem} alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
                <span className="font-heading text-xl italic text-cafe">{sabor.nome}</span>
                <span className="text-xs font-medium tracking-wide text-canela uppercase">Ver linha completa →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
