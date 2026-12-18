import { Link } from "react-router-dom";

export type ProdutoMockup = {
  nome: string;
  preco: string;
};

export function SaborProdutos({
  sabor,
  tagline,
  produtos,
}: {
  sabor: string;
  tagline: string;
  produtos: ProdutoMockup[];
}) {
  return (
    <section
      id={`produtos-${sabor.toLowerCase()}`}
      aria-labelledby={`produtos-${sabor.toLowerCase()}-titulo`}
      className="bg-rose/15 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-sm font-semibold tracking-[0.2em] text-canela uppercase">
          Linha {sabor}
        </p>
        <h2
          id={`produtos-${sabor.toLowerCase()}-titulo`}
          className="text-center font-heading text-3xl italic text-cafe sm:text-4xl"
        >
          {tagline}
        </h2>
        <p className="mt-4 text-center text-sm italic text-grafite/50">
          Catálogo de exemplo — nomes e preços fictícios, só para visualizar o layout.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map((produto) => (
            <li
              key={produto.nome}
              className="flex flex-col items-center gap-2 rounded-2xl bg-creme px-5 py-8 text-center shadow-sm"
            >
              <p className="font-heading text-base italic text-cafe">{produto.nome}</p>
              <p className="text-sm font-medium text-grafite/40">{produto.preco}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link to="/#sabores" className="text-sm font-medium tracking-wide text-canela hover:underline">
            ← Ver outros sabores
          </Link>
        </div>
      </div>
    </section>
  );
}
