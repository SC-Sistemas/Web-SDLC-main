/** Importaciones de React */
import React, { useState, useEffect } from "react";

/** Administrar formularios */
import { Form, Formik } from "formik";
import {
  Button,
  Input,
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
  Textarea,
} from "@material-tailwind/react";

/** librerias de utilidad */
import axios from "axios";

function ContactPage() {
  const [paises, setPaises] = useState([]);
  const [pais, setPais] = useState(144);

  useEffect(() => {
    axios
      .get("https://restcountries.com/v2/all")
      .then((respuesta) => {
        console.log(respuesta.data);
        setPaises(respuesta.data);
      })
      .catch((error) => {
        console.error("Error al obtener los datos:", error);
      });
  }, []);

  const initContacto = {
    nombre: "",
    correo: "",
    comentario: "",
    telefono: "",
  };
  const [contacto, setcontacto] = useState(initContacto);
  return (
    <div className=" h-screen bg-blue-gray-50 flex justify-center  items-center">
      <Formik
        initialValues={initContacto}
        enableReinitialize
        onSubmit={(e) => {
          const final = { ...e, codigo: `${paises[pais].callingCodes[0]}` };
          console.log(final);
          setcontacto(initContacto);
        }}
      >
        {({ handleChange }) => (
          <Form className=" bg-white rounded-xl shadow-lg p-10  flex flex-col justify-around gap-4  w-96">
            <div>
              <Input
                label="Nombre"
                type="text"
                onChange={handleChange}
                id="nombre"
                name="nombre"
                required
              />
            </div>

            <div>
              <Input
                label="Correo"
                type="email"
                onChange={handleChange}
                id="correo"
                name="correo"
                required
              />
            </div>

            <div className="relative flex w-full max-w-[24rem]">
              <Menu placement="bottom-start">
                <MenuHandler>
                  <Button
                    ripple={false}
                    variant="text"
                    color="blue-gray"
                    className="flex h-10 items-center gap-2 rounded-r-none border border-r-0 border-blue-gray-200 bg-blue-gray-500/10 pl-3"
                  >
                    {paises.length && (
                      <>
                        <img
                          src={paises[pais].flags.svg}
                          alt={paises[pais].name}
                          className="h-4 w-4 rounded-full object-cover"
                        />
                        {`+${paises[pais].callingCodes}`}
                      </>
                    )}
                  </Button>
                </MenuHandler>
                <MenuList className="max-h-[20rem] max-w-[18rem]">
                  {paises.map(({ name, flags, countryCallingCode }, index) => {
                    return (
                      <MenuItem
                        key={name}
                        value={name}
                        className="flex items-center gap-2"
                        onClick={() => setPais(index)}
                      >
                        <img
                          src={flags.svg}
                          alt={name}
                          className="h-5 w-5 rounded-full object-cover"
                        />
                        {name}
                        <span className="ml-auto">{countryCallingCode}</span>
                      </MenuItem>
                    );
                  })}
                </MenuList>
              </Menu>
              <Input
                placeholder="Telefono"
                type="tel"
                onChange={handleChange}
                id="telefono"
                name="telefono"
                className="rounded-l-none !border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{
                  className: "before:content-none after:content-none",
                }}
                containerProps={{
                  className: "min-w-0",
                }}
                required
                variant="outlined"
              />
            </div>

            <div>
              <Textarea
                rows={5}
                label="Comentarios"
                onChange={handleChange}
                id="comentario"
                name="comentario"
                required
              />
            </div>

            <div className=" flex justify-center">
              <Button variant="gradient" color="green" type="submit">
                Enviar
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default ContactPage;
