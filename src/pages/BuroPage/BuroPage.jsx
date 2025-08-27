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

function BuroPage() {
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
            Buró de Entidades Financieras
        </h1>
      </div>

      <div className=" flex gap-6 p-20">
        <div className=" w-2/6 ">
          <Card className="mt-6 shadow-2xl">
            <CardHeader color="transparent" className="relative">
              <Typography className=" font-bold w-full p-2 text-blue-800 text-lg">
                Buró
              </Typography>
            </CardHeader>
            <CardBody className=" ">
              <Button color="cyan" className=" w-full h-10 p-2 text-md">
                ¿Qué es el Buró de Entidades Financieras?
              </Button>
              {/* <Link to={"/une_guia"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  ¿Cómo presentar una Consulta o Reclamación?
                </Button>
              </Link>
              <Link to={"/une_form"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  Presentar una consulta o reclamación
                </Button> 
              </Link>*/}
            </CardBody>
          </Card>
        </div>

        <div className=" p-10 w-4/6">
          <h1 className=" text-3xl text-blue-700 font-bold">¿Qué es Buró?</h1>

          <h2 className=" text-2xl">
            El Buró de Entidades Financieras es una herramienta de consulta pública
            desarrollada por la CONDUSEF que permite conocer el comportamiento y desempeño
            de las instituciones financieras, incluyendo reclamaciones, sanciones, cláusulas
            abusivas, comisiones, productos, entre otros datos importantes. Esta información
            te permite tomar mejores decisiones sobre con quién contratar productos o servicios
            financieros y ejercer tus derechos como usuario.
          </h2>
          <br /><hr /><br />
          <h2 className="text-2xl">
                Para conocer la información del sector asegurador, se podrá acceder al sitio:&nbsp;
                <a
                    href="https://www.buro.gob.mx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline"
                >
                    www.buro.gob.mx
                </a>
            </h2>
            <br /><hr /><br />
            <h2 className="text-2xl">
                Podrás consultar la información que consta de Seguros de las Californias , en el Buró de Entidades Financieras en la liga:&nbsp;
                <a
                    href="https://www.buro.gob.mx/general_gob.php?id_sector=22&id_periodo=43"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline"
                >
                    www.buro.gob.mx/general_gob
                </a>
            </h2>
            <br />
          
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
                <Typography>TEL: 6645123480 EXT. 118; TEL: 6645123497.</Typography>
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
                  une@segurosdelascalifornias.com
                </Typography>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuroPage;
