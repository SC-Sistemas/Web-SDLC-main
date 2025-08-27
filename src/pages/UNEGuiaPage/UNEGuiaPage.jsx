import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`${
        id === open ? "rotate-180" : ""
      } h-5 w-5 transition-transform`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

function UNEGuiaPage() {
  const [openAcc1, setOpenAcc1] = useState(false);
  const [openAcc2, setOpenAcc2] = useState(false);
  const [openAcc3, setOpenAcc3] = useState(false);

  const handleOpenAcc1 = () => setOpenAcc1((cur) => !cur);
  const handleOpenAcc2 = () => setOpenAcc2((cur) => !cur);
  const handleOpenAcc3 = () => setOpenAcc3((cur) => !cur);

  return (
    <div className=" flex flex-col justify-center items-center ">
      <div
        style={{
          backgroundImage: 'url("./img/une.jpg")',
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className=" w-full h-80 flex justify-center text-center items-center"
      >
        <h1 className=" text-8xl px-48 text-white py-4">
          Unidad Especializada de Atención a Usuarios (UNE)
        </h1>
      </div>

      <div className=" flex gap-6 p-20">
        <div className=" w-2/6 ">
          <Card className="mt-6 shadow-2xl">
            <CardHeader color="transparent" className="relative">
              <Typography className=" font-bold w-full p-2 text-blue-800 text-lg">
                UNE
              </Typography>
            </CardHeader>
            <CardBody className=" ">
              <Link to={"/une"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  ¿Qué es UNE?
                </Button>
              </Link>
              <Button color="cyan" className=" w-full h-10 p-2 text-md">
                ¿Cómo presentar una Consulta o Reclamación?
              </Button>
              <Link to={"/une_form"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  Presentar una consulta o reclamación
                </Button>
              </Link>
            </CardBody>
          </Card>
        </div>

        <div className=" p-10 w-4/6">
          <h1 className=" text-2xl text-blue-700 font-bold">
            Guía para presentar una consulta o reclamación.
          </h1>

          <h2 className=" text-xl">
            A continuación se presenta una guia paso a paso a los asegurados,
            beneficiarios y/o terceros que deseen realizar trámites a través de
            la Unidad Especializada de Atención a Usuarios (UNE) de Seguros de
            las Californias
          </h2>

          <div className="">
            <Card className="mt-6 shadow-2xl">
              <CardBody>
                <Accordion
                  open={openAcc1}
                  icon={<Icon id={1} open={openAcc1} />}
                >
                  <AccordionHeader onClick={() => handleOpenAcc1()}>
                    <Typography className=" text-xl text-blue-800 font-bold">
                      ¿Cuándo realizar una consulta?
                    </Typography>
                  </AccordionHeader>
                  <AccordionBody>
                    <Typography className=" text-lg">
                      En caso de que requiera orientación o asistencia sobre
                      algún trámite, producto o servicio ofrecido por Seguros de
                      las Californias
                    </Typography>
                  </AccordionBody>
                </Accordion>
                <Accordion
                  open={openAcc2}
                  icon={<Icon id={2} open={openAcc2} />}
                >
                  <AccordionHeader onClick={() => handleOpenAcc2()}>
                    <Typography className=" text-xl text-blue-800 font-bold">
                      ¿Cuándo ingresar una reclamación?
                    </Typography>
                  </AccordionHeader>
                  <AccordionBody>
                    <Typography className=" text-lg">
                      En caso de que usted solicite la revaloración de un
                      trámite, servicio o producto ofrecido por Seguros de
                      las Californias
                    </Typography>
                  </AccordionBody>
                </Accordion>
                <Accordion
                  open={openAcc3}
                  icon={<Icon id={3} open={openAcc3} />}
                >
                  <AccordionHeader onClick={() => handleOpenAcc3()}>
                    <Typography className=" text-xl text-blue-800 font-bold">
                      ¿Cómo ingresar una Consulta o Reclamación?
                    </Typography>
                  </AccordionHeader>
                  <AccordionBody>
                    <Typography className=" text-lg">
                      {`Seleccionar "Presentar una consulta o reclamación dentro
                      del menú de opciones y elegir alguna de las dos vías: `}
                    </Typography>

                    <Typography className=" text-lg pt-4">
                      a. Formulario: Requisitar los campos del formulario
                      correspondiente a la solicitud que desea realizar
                    </Typography>

                    <Typography className=" text-lg pt-4">
                      b. Correo electrónico: Enviar un email a
                      atencion.clientesl@segurosdelascalifornias.com incluyendo
                      los siguientes datos:
                    </Typography>

                    <ul className=" text-lg pt-2 pl-5">
                      <li className=" pt-2">
                        a. Identificación del reclamante
                      </li>
                      <li className=" pt-2">
                        b. Correo electrónico y/o celular en donde será
                        contactado
                      </li>
                      <li className=" pt-2">
                        c. Número de Póliza y/o siniestro (cuando aplique)
                      </li>
                      <li className=" pt-2">
                        d. Relato de los hechos que originaron la queja u
                        opinión en forma clara y objetiva.
                      </li>
                      <li className=" pt-2">
                        e. Identificación del Departamento o Agente, si la
                        queja, opinión o sugerencia se originó a través de su
                        actuación.
                      </li>
                      <li className=" pt-2">
                        f. Comentarios adicionales y peticiones (opcional)
                      </li>
                      <li className=" pt-2">
                        g. Lugar, fecha y firma del reclamante.
                      </li>
                    </ul>
                  </AccordionBody>
                </Accordion>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UNEGuiaPage;
