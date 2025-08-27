import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Textarea,
  Typography,
  Radio,
} from "@material-tailwind/react";
import { useFormik } from "formik";

import { Link } from "react-router-dom";
import { crearUNE } from "../../api/une.api";
import * as yup from "yup";

function UNEFormPage() {
  const UNEForm = {
    nombre: "",
    primer_apellido: "",
    segundo_apellido: "",
    email: "",
    numero_celular: "",
    numero_poliza: "",
    numero_siniestro: "",
    es_cliente_sdcl: false,
    clasificacion_documento: false,
    comentarios_hechos_originales_queja_sugerencia: "",
    contacto_preferido: false,
    datos_extra: null,
  };

  const UNEschema = yup.object().shape({
    nombre: yup.string().required("*obligatorio"),
    primer_apellido: yup.string().required("*obligatorio"),
    segundo_apellido: yup.string().required("*obligatorio"),
    email: yup.string().email("formato de correo").required("*obligatorio"),
    numero_celular: yup.string().required("*obligatorio"),
    es_cliente_sdcl: yup.boolean().required("*obligatorio"),
    clasificacion_documento: yup.boolean().required("*obligatorio"),
    comentarios_hechos_originales_queja_sugerencia: yup.string().required("*obligatorio"),
    contacto_preferido: yup.boolean().required("*obligatorio"),
  });

  const handleSubmintForm = async (values) => {
    let es_cliente_sdcl = values.es_cliente_sdcl;
    let contacto_preferido = values.contacto_preferido;
    let clasificacion_documento = values.clasificacion_documento;

    if (typeof es_cliente_sdcl === "string") {
      es_cliente_sdcl = values.es_cliente_sdcl === "true";
    }

    if (typeof contacto_preferido === "string") {
      contacto_preferido = values.contacto_preferido === "true";
    }

    if (typeof clasificacion_documento === "string") {
      clasificacion_documento = values.clasificacion_documento === "true";
    }

    const req = {
      ...values,
      es_cliente_sdcl: es_cliente_sdcl,
      contacto_preferido: contacto_preferido,
      clasificacion_documento: clasificacion_documento,
    };

    try {
      const res = await crearUNE(req);
      console.log(res);
      formik.resetForm();
      formik.setValues(UNEForm);
    } catch (error) {
      console.log(error);
    }
  };

  const formik = useFormik({
    initialValues: UNEForm,
    validationSchema: UNEschema,
    onSubmit: handleSubmintForm,
  });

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
              <Link to={"/une"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  ¿Qué es UNE?
                </Button>
              </Link>
              <Link to={"/une_guia"}>
                <Button color="white" className=" w-full h-10 p-2 text-md">
                  ¿Cómo presentar una Consulta o Reclamación?
                </Button>
              </Link>
              <Button color="cyan" className=" w-full h-10 p-2 text-md">
                Presentar una consulta o reclamación
              </Button>
            </CardBody>
          </Card>
        </div>

        <div className=" p-10 w-4/6">
          <h1 className=" text-3xl text-blue-700 font-bold">
            Presentar una consulta o reclamación
          </h1>
          {console.log()}
          <div className=" flex items-center justify-center w-full ">
            <Card className="mt-6 shadow-2xl w-full">
              <CardBody className=" flex flex-col justify-center items-center text-lg">
                <div className=" mb-4 w-full">
                  <Input
                    id="nombre"
                    size="lg"
                    label="Nombre del Usuario "
                    color="blue"
                    onChange={formik.handleChange}
                    value={formik.values.nombre}
                  />

                  <label className=" text-red-400 text-lg">
                    {formik.errors.nombre}
                  </label>
                </div>
                <div className=" flex gap-4 mb-4 w-full text-2xl">
                  <div className=" w-full">
                    <Input
                      id="primer_apellido"
                      size="lg"
                      label="Primer Apellido"
                      color="blue"
                      onChange={formik.handleChange}
                      value={formik.values.primer_apellido}
                    />
                    <label className=" text-red-400 text-lg">
                      {formik.errors.primer_apellido}
                    </label>
                  </div>

                  <div className=" w-full">
                    <Input
                      id="segundo_apellido"
                      size="lg"
                      label="Segundo Apellido"
                      color="blue"
                      onChange={formik.handleChange}
                      value={formik.values.segundo_apellido}
                    />
                    <label className=" text-red-400 text-lg">
                      {formik.errors.segundo_apellido}
                    </label>
                  </div>
                </div>
                <div className=" flex gap-4 mb-4 w-full ">
                  <div className=" w-full">
                    <Input
                      id="email"
                      size="lg"
                      label="Email"
                      color="blue"
                      onChange={formik.handleChange}
                      value={formik.values.email}
                    />
                    <label className=" text-red-400 text-lg">
                      {formik.errors.email}
                    </label>
                  </div>
                  <div className=" w-full">
                    <Input
                      id="numero_celular"
                      size="lg"
                      label="Número de Celular"
                      color="blue"
                      onChange={formik.handleChange}
                      value={formik.values.numero_celular}
                    />
                    <label className=" text-red-400 text-lg">
                      {formik.errors.numero_celular}
                    </label>
                  </div>
                </div>
                <div className=" flex gap-4 mb-4 w-full ">
                  <Input
                    id="numero_poliza"
                    size="lg"
                    label="Número de Póliza"
                    color="blue"
                    onChange={formik.handleChange}
                    value={formik.values.numero_poliza}
                  />
                  <Input
                    id="numero_siniestro"
                    size="lg"
                    label="Número de Siniestro"
                    color="blue"
                    onChange={formik.handleChange}
                    value={formik.values.numero_siniestro}
                  />
                </div>

                <div className=" flex justify-around mb-4 w-full ">
                  <div className=" flex justify-center items-center">
                    <label>Es cliente SDLC</label>
                    <Radio
                      name="es_cliente_sdcl"
                      color="blue"
                      label="Si"
                      value={true}
                      onChange={formik.handleChange}
                    />
                    <Radio
                      name="es_cliente_sdcl"
                      color="blue"
                      label="No"
                      value={false}
                      onChange={formik.handleChange}
                      defaultChecked
                    />
                  </div>

                  <div className=" flex justify-center items-center">
                    <label>Clasifique a este documento</label>
                    <Radio
                      name="clasificacion_documento"
                      color="blue"
                      label="Queja"
                      value={true}
                      onChange={formik.handleChange}
                    />
                    <Radio
                      name="clasificacion_documento"
                      color="blue"
                      label="Sugerencia"
                      value={false}
                      onChange={formik.handleChange}
                      defaultChecked
                    />
                  </div>
                </div>

                <div className="  gap-4 mb-4 w-full ">
                  <Textarea
                    id="comentarios_hechos_originales_queja_sugerencia"
                    size="lg"
                    label="Comentarios sobre los hechos que originaron la queja o sugerencia:"
                    color="blue"
                    onChange={formik.handleChange}
                    value={
                      formik.values
                        .comentarios_hechos_originales_queja_sugerencia
                    }
                  />
                  <label className=" text-red-400 text-lg">
                    {
                      formik.errors
                        .comentarios_hechos_originales_queja_sugerencia
                    }
                  </label>
                </div>

                <div className=" flex justify-around mb-4 w-full ">
                  <div className=" flex justify-center items-center">
                    <label>Desea que lo contactemos atravez de: </label>
                    <Radio
                      name="contacto_preferido"
                      color="blue"
                      label="Email"
                      value={true}
                      onChange={formik.handleChange}
                    />
                    <Radio
                      name="contacto_preferido"
                      color="blue"
                      label="Celular"
                      value={false}
                      onChange={formik.handleChange}
                      defaultChecked
                    />
                  </div>
                </div>

                <div>
                  <Button
                    onClick={() => {
                      formik.handleSubmit();
                    }}
                    color="blue"
                  >
                    Enviar
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UNEFormPage;
