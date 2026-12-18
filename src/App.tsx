import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { SaborBaunilhaPage } from "./pages/SaborBaunilhaPage";
import { SaborCafePage } from "./pages/SaborCafePage";
import { SaborCanelaPage } from "./pages/SaborCanelaPage";
import { SaborMorangoPage } from "./pages/SaborMorangoPage";

function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-creme focus:px-4 focus:py-2 focus:text-cafe"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sabores/cafe" element={<SaborCafePage />} />
          <Route path="/sabores/morango" element={<SaborMorangoPage />} />
          <Route path="/sabores/baunilha" element={<SaborBaunilhaPage />} />
          <Route path="/sabores/canela" element={<SaborCanelaPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
