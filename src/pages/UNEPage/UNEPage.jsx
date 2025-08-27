import { faMailBulk, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import { Link } from "react-router-dom";

function UNEPage() {
  return (
    <div className=" flex  flex-col justify-center items-center ">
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
              <Button color="cyan" className=" w-full h-10 p-2 text-md">
                ¿Qué es UNE?
              </Button>
              <Link to={"/une_guia"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  ¿Cómo presentar una Consulta o Reclamación?
                </Button>
              </Link>
              <Link to={"/une_form"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  Presentar una consulta o reclamación
                </Button>
              </Link>
            </CardBody>
          </Card>
        </div>

        <div className=" p-10 w-4/6">
          <h1 className=" text-3xl text-blue-700 font-bold">¿Qué es UNE?</h1>

          <h2 className=" text-2xl">
            La Unidad Especializada de Atención a usuarios (UNE) de Seguros de
            las Californias tiene como objetivo atender consultas y
            reclamaciones de los usuarios. Para brindar este servicio, ponemos a
            disposición del usuario dos medios de contacto:
          </h2>

          <div className=" flex items-center justify-center gap-4">
            <Card className="mt-6 w-96 shadow-2xl">
              <CardBody className=" flex flex-col justify-center items-center">
                <FontAwesomeIcon
                  icon={faPhone}
                  className=" w-5 h-5 rounded-full bg-blue-400 p-4 text-white"
                />

                <Typography variant="h5" color="blue-gray" className="mb-2">
                  Via telefonica
                </Typography>
                <Typography>664-512-34-80</Typography>
              </CardBody>
            </Card>

            <Card className="mt-6 w-96 shadow-2xl">
              <CardBody className=" flex flex-col justify-center items-center">
                <FontAwesomeIcon
                  icon={faMailBulk}
                  className=" w-5 h-5 rounded-full bg-blue-400 p-4 text-white"
                />

                <Typography variant="h5" color="blue-gray" className="mb-2">
                  Via correo Electronico
                </Typography>
                <Typography>
                  atencion.clientes@segurosdelascalifornias.com
                </Typography>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UNEPage;
