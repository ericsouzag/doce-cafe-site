import { useRef } from "react";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export type FloatingAsset = {
  src: string;
  alt: string;
  /** Classes Tailwind de posição absoluta + tamanho (ex.: "top-[8%] left-[6%] w-16 sm:w-24"). */
  className: string;
  /** Intensidade do deslocamento em relação ao mouse (profundidade). */
  depth: number;
  /** Duração da flutuação ociosa, em segundos. */
  duration: number;
  /** Atraso da flutuação ociosa, em segundos — evita que todos se movam em sincronia. */
  delay: number;
  /** Inclinação estática, em graus. */
  rotate?: number;
};

export function SaborHero({
  sabor,
  nomeCientifico,
  tagline,
  mainImageSrc,
  mainImageAlt,
  floatingAssets,
}: {
  sabor: string;
  nomeCientifico: string;
  tagline: string;
  mainImageSrc: string;
  mainImageAlt: string;
  floatingAssets: FloatingAsset[];
}) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.5 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Sabor ${sabor}`}
      // Creme um pouco mais quente que --color-creme — casa com o fundo dos
      // renders 3D, evitando um contraste visível entre a seção e as imagens.
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#f1e8d8] px-4 pt-24 pb-16 sm:px-6"
    >
      {floatingAssets.map((asset, i) => (
        <FloatingElement key={i} asset={asset} springX={springX} springY={springY} reduceMotion={!!reduceMotion} />
      ))}

      <div className="relative flex flex-col items-center">
        {/* Nome escrito atrás da ilustração, puramente decorativo — o <h1>
            acessível é o sr-only logo abaixo. */}
        <div aria-hidden="true" className="relative z-0 flex flex-col items-center text-center">
          <span className="font-sans text-6xl font-bold tracking-[0.06em] text-cafe uppercase sm:text-7xl lg:text-8xl">
            {sabor}
          </span>
          <span className="mt-1 font-sans text-[2rem] font-semibold tracking-wide text-cafe/60 italic">
            {nomeCientifico}
          </span>
        </div>

        <motion.img
          src={mainImageSrc}
          alt={mainImageAlt}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-3 w-56 sm:-mt-4 sm:w-72 lg:-mt-6 lg:w-80"
        />
      </div>

      <div className="relative z-10 mt-8 text-center">
        <h1 className="sr-only">{sabor}</h1>
        <p className="text-sm text-cafe/70 sm:text-base">{tagline}</p>
      </div>
    </section>
  );
}

function FloatingElement({
  asset,
  springX,
  springY,
  reduceMotion,
}: {
  asset: FloatingAsset;
  springX: ReturnType<typeof useSpring>;
  springY: ReturnType<typeof useSpring>;
  reduceMotion: boolean;
}) {
  const x = useTransform(springX, (v) => v * asset.depth * 60);
  const y = useTransform(springY, (v) => v * asset.depth * 60);
  const rotate = asset.rotate ?? 0;

  return (
    <motion.div
      style={reduceMotion ? { rotate } : { x, y, rotate }}
      className={`pointer-events-none absolute z-[6] select-none ${asset.className}`}
    >
      <motion.img
        src={asset.src}
        alt={asset.alt}
        initial={{ opacity: 0 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -14, 0] }}
        transition={
          reduceMotion
            ? { duration: 0.6 }
            : {
                opacity: { duration: 0.6 },
                y: { duration: asset.duration, delay: asset.delay, repeat: Infinity, ease: "easeInOut" },
              }
        }
        className="h-full w-full object-contain"
      />
    </motion.div>
  );
}
