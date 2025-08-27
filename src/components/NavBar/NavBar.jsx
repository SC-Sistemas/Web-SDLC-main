import Logo from "../../assets/logo/nav-logo.png";
import CelullarLogo from "../../assets/logo/MenuCelular.JPG"
import FloyoutLink from "./Animation/FloyoutLink";

// Contenido de Cada boton
import ProductosContent from "./Content/ProductContent";

// Nav Bar para celular
import React, { useEffect, useState } from 'react'


const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    //Mostrar el boton del 
    const [showButtonNav, setShowButtonNav] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setShowButtonNav(window.innerWidth < 960);
        };

        handleResize(); // Ejecutar al cargar el componente
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    //Contenidos de cada Opcion


    return (
        <div className="bg-[#19589e]">
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
                    <div className="flex lg:flex-1">
                        <a href="/" className="-m-1.5 p-1.5">
                            <span className="sr-only">Your Company</span>
                            <img className="h-8 w-auto" src={Logo} alt="" />
                        </a>
                    </div>
                    {showButtonNav && (
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                        >
                            <span className="sr-only">Open main menu</span>
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                                />
                            </svg>
                        </button>
                    )}
                    <div className="hidden lg:flex lg:gap-x-12">
                        {/* Menu Inicio */}
                        <div>
                            <FloyoutLink href="/">
                                Inicio
                            </FloyoutLink>
                        </div>
                        <div>
                            <FloyoutLink href="/acercade">
                                Nosotros
                            </FloyoutLink>
                        </div>
                        <div>
                            <FloyoutLink href="/acercade">
                                ¿Por que SC?
                            </FloyoutLink>
                        </div>
                        <div>
                            <FloyoutLink href="/servicios" FlyoutContent={ProductosContent}>
                                Nuestros Seguros
                            </FloyoutLink>
                        </div>
                        <div>
                            <FloyoutLink href="/acercade">
                                Atencion a Segurados
                            </FloyoutLink>
                        </div>

                    </div>
                    <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                        <a href="/contacto" className="text-sm/6 font-semibold text-gray-900">Contacto<span aria-hidden="true">&rarr;</span></a>
                    </div>
                </nav>
                {/* Menu para celular*/}

                {mobileMenuOpen && (
                    <div className="lg:hidden" role="dialog" aria-modal="true">
                        {/* Contenido del menu*/}
                        <div className="fixed inset-0 z-50"></div>
                        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                            <div className="flex items-center justify-between">
                                <a href="#" className="-m-1.5 p-1.5">
                                    <span className="sr-only">Your Company</span>
                                    <img className="h-8 w-auto" src={CelullarLogo} />
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="-m-2.5 rounded-md p-2.5 text-gray-700"
                                >
                                    <span className="sr-only">Close menu</span>
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <div className="mt-6 flow-root">
                                <div className="-my-6 divide-y divide-gray-500/10">
                                    <div className="space-y-2 py-6">
                                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Product</a>
                                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Features</a>
                                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Marketplace</a>
                                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Company</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </header>
        </div>
    )
}
export default Navbar;