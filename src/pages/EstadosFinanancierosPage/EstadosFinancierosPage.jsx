import React, { useState } from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
  Switch,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";

function EstadosFinancierosPage() {
  const [anual, setAnual] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(0);

  const data = [
    {
      label: "2025",
      value: "2025",
      desc: `Este es el resumen de los estados financieros anuales del año 2025.`,
      divisiones: [
        { title: "Primer Trimestre", contenido: "Resumen Q1" },
        /*{ title: "Segundo Trimestre", contenido: "Resumen Q2" },
        { title: "Tercer Trimestre", contenido: "Resumen Q3" },
        { title: "Cuarto Trimestre", contenido: "Resumen Q4" },*/
      ],
    },
  ];

  const handleAnual = () => setAnual(!anual);
  const handleOpen = (value) =>
    setOpenAccordion(openAccordion === value ? 0 : value);

  const CUSTOM_ANIMATION = {
    mount: { scale: 1 },
    unmount: { scale: 0.9 },
  };

  // Función para generar ruta del PDF en modo trimestral
  const generarRutaTrimestral = (año, trimestre) => {
    const trimestreLimpio = trimestre
      .normalize("NFD") // elimina acentos
      .replace(/[\u0300-\u036f]/g, "") // elimina diacríticos
      .toLowerCase()
      .replace(/\s+/g, "-"); // convierte espacios a guiones
  
    return `/estados_financieros/estado-financiero-${año}-${trimestreLimpio}.pdf`;
  }; /* los documentos deben se llamados 
        "Primer Trimestre" → /pdfs/estado-financiero-2025-primer-trimestre.pdf
        "Segundo Trimestre" → /pdfs/estado-financiero-2025-segundo-trimestre.pdf */

  // Función para ruta anual
  const generarRutaAnual = (año) =>
    `/estados_financieros/estado-financiero-2025-primer-trimestrel.pdf`;

  return (
    <div>
      <div className="flex bg-blue-gray-50 h-screen">
        <section className="md:m-10 rounded-xl shadow-lg bg-white w-full h-max">
          <div className="flex flex-rows justify-start items-center w-full p-2">
            <p className="px-2">{anual ? "Anual" : "Trimestral"}</p>
            <Switch color="teal" defaultChecked onClick={handleAnual} />
          </div>
          <div className="m-4">
            <Tabs id="custom-animation" value="2025" orientation="vertical">
              <TabsHeader className="w-32">
                {data.map(({ label, value }) => (
                  <Tab key={value} value={value} className="text-[#19589e]">
                    {label}
                  </Tab>
                ))}
              </TabsHeader>
              <TabsBody
                animate={{
                  initial: { y: 250 },
                  mount: { y: 0 },
                  unmount: { y: 250 },
                }}
              >
                {data.map(({ value, desc, divisiones }) => (
                  <TabPanel key={value} value={value} className="py-0">
                    {anual ? (
                      <div>
                        <p>{desc}</p>
                        <a
                          href={generarRutaAnual(value)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline block mt-2"
                          // aqui colocar el texto del link anual
                        >
                          
                        </a>
                      </div>
                    ) : (
                      <div className="flex flex-col">
                        {divisiones.map(({ title, contenido }, i) => (
                          <Accordion
                            open={openAccordion === i + 1}
                            animate={CUSTOM_ANIMATION}
                            key={i}
                          >
                            <AccordionHeader onClick={() => handleOpen(i + 1)}>
                              {title}
                            </AccordionHeader>
                            <AccordionBody>
                              <p>{contenido}</p>
                              <a
                                href={generarRutaTrimestral(value, title)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 underline block mt-2"
                              >
                                Ver PDF del {title}
                              </a>
                            </AccordionBody>
                          </Accordion>
                        ))}
                      </div>
                    )}
                  </TabPanel>
                ))}
              </TabsBody>
            </Tabs>
          </div>
        </section>
      </div>
    </div>
  );
}

export default EstadosFinancierosPage;
