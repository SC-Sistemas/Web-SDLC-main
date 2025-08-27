/** Importaciones de React */
import React, { useState, useEffect } from "react";

/** otras Importaciones */
import styled from "styled-components";

/** Imagenes incorporadas */
import Logo from "../assets/logo/nav-logo.png";

/** Manejador de Iconos */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faHome,
  faInfoCircle,
  faMailBulk,
  faUsers,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

/** Componentes de Material Tailwind */
import { Navbar, IconButton, Collapse } from "@material-tailwind/react";
import { AnimatePresence, motion } from "framer-motion";

// Animación de Links 
const FloyoutLink = ({ children, href, FlyoutContent }) => {
  const [open, setOpen] = useState(false);
  const showFlyout = open && FlyoutContent;

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="group relative h-fit w-fit"
    >
      <a href={href} className="relative text-white">
        {children}
        <span
          style={{
            transform: showFlyout ? "scaleX(1)" : "scaleX(0)"
          }}
          className="absolute -bottom-2 -left-2 -right-2 h-1 origin-left rounded-full bg-indigo-300 transition-transform duration-300 ease-out"
        />
      </a>
      <AnimatePresence>
        {showFlyout && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ x: "-50%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-1/2 top-24  bg-white text-black"
          >
            <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />
            <div className="absolute left-1/2 top-0 h-4 w-4 -tranlate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
            <FlyoutContent />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

//Contenido de productos
const ProductosContent = () => {
  return (
    <div className="w-64 bg-white p-6 shadow-xl">
      <div className="mb-3 space-y-3">
        <h3 className="font-semibold">Productos Basicos</h3>
        <a href="/servicios" className="bock text-sm hover:underline">Basico Estandarizado</a>
      </div>
      <div className="mb-3 space-y-3">
        <h3 className="font-semibold">Productos Invididuales</h3>
        <a href="/delascalifornias" className="bock text-sm hover:underline">De Las Californias</a>
      </div>
    </div>
  );
}

const StyledIconWithShadow = styled(FontAwesomeIcon)`
  text-shadow: 10px 10px 10px black;
`;



function NavbarComponent() {
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false)
    );
  }, []);

  return (
    <div className="relative z-50 overflow-visible bg-transparent">
      <Navbar
        className="relative z-50 overflow-visible rounded-none border-none bg-transparent"
        shadow={false}
        color="transparent"
      >
        {/* Logo */}
        <div className="container mx-3 flex items-center justify-start text-blue-gray-900">
          <a href="/" className="group relative flex items-center">
            <div className="flex items-center text-2xl">
              <img src={Logo} alt="logo_sdlc" className="w-25" />
            </div>
          </a>

          {/* Menú Desktop */}
          <div className="overflow-visible hidden lg:block">
            <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
              <FloyoutLink href="/">
                <div className="flex items-center gap-2 text-black  hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faHome} className="w-4 h-4" />
                  <span className="font-fuenteSC font-bold">INICIO</span>
                </div>
              </FloyoutLink>

              <FloyoutLink href="/acercade">
                <div className="flex items-center gap-2 text-black hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faInfoCircle} className="w-4 h-4" />
                  <span className="text-base font-fuenteSC font-bold">NOSOTROS</span>
                </div>
              </FloyoutLink>

              <FloyoutLink href="/acercade">
                <div className="flex items-center gap-2 text-black hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faInfoCircle} className="w-4 h-4" />
                  <span className="text-base font-fuenteSC font-bold">¿POR QUE SC?</span>
                </div>
              </FloyoutLink>

              <FloyoutLink href="/servicios" FlyoutContent={ProductosContent}>
                <div className="flex items-center gap-2 text-black hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faUsers} className="w-4 h-4" />
                  <span className="text-base font-fuenteSC font-bold">Nuestros Seguros</span>
                </div>
              </FloyoutLink>

              <FloyoutLink href="/contacto">
                <div className="flex items-center gap-2 text-black hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faMailBulk} className="w-4 h-4" />
                  <span className="text-base font-fuenteSC font-bold">Atencion a Asegurados </span>
                </div>
              </FloyoutLink>

              <FloyoutLink href="/contacto">
                <div className="flex items-center gap-2 text-black hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faMailBulk} className="w-4 h-4" />
                  <span className="text-base font-semibold">Contacto</span>
                </div>
              </FloyoutLink>
            </ul>
          </div>

          {/* Botón hamburguesa para móviles */}
          <IconButton
            variant="text"
            className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
            ripple={false}
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
            ) : (
              <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
            )}
          </IconButton>
        </div>

        {/* Menú para móviles */}
        <Collapse open={openNav}>
          <div className="container mx-auto overflow-visible">
            <div className="overflow-visible relative">
              <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
                <a href="/" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faHome} className="w-4 h-4" />
                  <span className="text-base font-semibold">Inicio</span>
                </a>
                <a href="/acercade" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faInfoCircle} className="w-4 h-4" />
                  <span className="text-base font-semibold">Nosotros</span>
                </a>
                <a href="/acercade" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faInfoCircle} className="w-4 h-4" />
                  <span className="text-base font-semibold">POR QUE SC</span>
                </a>
                <a href="/servicios" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faUsers} className="w-4 h-4" />
                  <span className="text-base font-semibold">Nuestros Seguros</span>
                </a>
                <a href="/contacto" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faMailBulk} className="w-4 h-4" />
                  <span className="text-base font-semibold">Atencion a Asegurados</span>
                </a>
                <a href="/contacto" className="flex items-center gap-2 text-white hover:bg-blue-800 p-2 rounded-lg">
                  <StyledIconWithShadow icon={faMailBulk} className="w-4 h-4" />
                  <span className="text-base font-semibold">Contacto</span>
                </a>
              </ul>
            </div>
          </div>
        </Collapse>
      </Navbar>
    </div>
  );
}

export default NavbarComponent;
