/** React Importaciones */
import { BrowserRouter, Route, Routes } from "react-router-dom";

/** Componentes */
import FooterComponent from "./components/FooterComponent";
import NavbarComponent from "./components/NavbarComponent";

/** Paginas */
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage/AboutPage";
import EstadosFinancierosPage from "./pages/EstadosFinanancierosPage/EstadosFinancierosPage";
import ContactPage from "./pages/ContactPage/ContactPage";
import UNEPage from "./pages/UNEPage/UNEPage";
import UNEGuiaPage from "./pages/UNEGuiaPage/UNEGuiaPage";
import UNEFormPage from "./pages/UNEFormPage/UNEFormPage";
import Servicios from "./pages/Servicios/Servicios";
import DelasCalifornias from "./pages/Servicios/Productos/DelasCalifornias";

//Nuevo componentes
import Navbar from "./components/NavBar/NavBar";
import Footer from "./components/FooterBar/Footer";

//Productos
import BasicoEstandarizado from "./pages/Servicios/Productos/Estandarizados/BasicoEstandarizado";

/** PATHS */
import {
  ACERCA,
  CONTACTO,
  ESTADOS_FINANCIEROS,
  FORM,
  GUIA,
  INICIO,
  UNE,
  SERVICIOS,
  BURO,
  DELASCALIFORNIAS,
  BASICOESTANDARIZADO
} from "./utils/paths";
import BuroPage from "./pages/BuroPage/BuroPage";


function App() {
  return (
    <>
      <BrowserRouter>
        <div className="flex flex-col">
          <Navbar />
          <Routes>
            <Route path={INICIO} element={<HomePage />} />
            <Route path={ACERCA} element={<AboutPage />} />
            <Route
              path={ESTADOS_FINANCIEROS}
              element={<EstadosFinancierosPage />}
            />
            <Route path={SERVICIOS} element={<Servicios />} />
            <Route path={CONTACTO} element={<ContactPage />} />
            <Route path={UNE} element={<UNEPage />} />
            <Route path={GUIA} element={<UNEGuiaPage />} />
            <Route path={FORM} element={<UNEFormPage />} />
            <Route path={BURO} element={<BuroPage />} />
            <Route path={DELASCALIFORNIAS} element={<DelasCalifornias />} />
            <Route path={BASICOESTANDARIZADO} element={<BasicoEstandarizado />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
