/**  */
import React from "react";

import Logo from "/img/logo.png";

import {
  faArrowsRotate,
  faBinoculars,
  faBullseye,
  faCheck,
  faClock,
  faHands,
  faLightbulb,
  faPersonCircleQuestion,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function AboutPage() {
  const listaDeValores = [
    {
      text: "La transformación social y económica de nuestro país",
      icon: faArrowsRotate,
    },
    {
      text: "La eficiencia y calidad en la atención a los asegurados",
      icon: faClock,
    },
    {
      text: "Innovación basada en la participación de las partes interesadas",
      icon: faLightbulb,
    },
    { text: "La inclusión para el desarrollo", icon: faUsers },
    {
      text: "El Cumplimiento de la regulación y normatividad de la Comisión Nacional de Seguros y Fianzas (CNSF)",
      icon: faCheck,
    },
  ];

  const listaInformacion = [
    {
      title: "¿Quienes somos?",
      icon: faPersonCircleQuestion,
      descripcion: `Seguros de las Californias, es una respuesta al 20% de la
                    población en el Estado de Baja California que carece de
                    atención médica. La población de 3.8 millones de habitantes
                    está concentrada en un área conurbada de los municipios de
                    Tijuana y Rosarito con un 54%, en el municipio de Mexicali
                    se localiza el 29% de la población, en el municipio de
                    Ensenada 12% y la población restante del 5%, se ubica en los
                    municipios de San Quintín, San Felipe y Tecate.
                    Prácticamente la mitad de la Población es Económicamente
                    Activa, esencialmente en los sectores de servicios y
                    manufacturero.`,
    },
    {
      title: "Mision",
      icon: faBullseye,

      descripcion: `Garantizar atención médica de calidad a costos accesibles para
                    la seguridad y bienestar familiar.`,
    },
    {
      title: "Vision",
      icon: faBinoculars,

      descripcion: `Ser una empresa innovadora y sostenible que contribuya al
                    bienestar de los asegurados y de las comunidades a las cuales
                    sirve`,
    },
    { title: "Valores", icon: faHands, descripcion: listaDeValores },
  ];

  return (
    <>
      <main className=" flex justify-center items-center uppercase text-slate-950 bg-blue-gray-50 ">
        <div className=" rounded-lg shadow-lg bg-white sm:m-1 md:m-5 text-[#19589e]">
          <article className=" w-full">
            <section className=" flex justify-center items-center my-10">
              <div className=" flex flex-col items-center justify-center ">
                <img
                  src={Logo}
                  alt="seguro de las californias"
                  className=" w-5/6 sm:w-1/2"
                />
              </div>
            </section>
            <section className="flex flex-col justify-center items-center mb-10">
              {listaInformacion.map((item, i) => (
                <div key={i} className=" flex flex-col items-center w-full ">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className=" w-10 h-10 p-2 mt-4 text-[#009982]"
                  />
                  <div className="flex flex-col justify-center sm:mb-4 items-center h-1/2 w-5/6 sm:w-1/2 ">
                    <h2 className=" font-bold sm:text-lg md:text-xl my-2">
                      {item.title}
                    </h2>
                    {typeof item.descripcion === "string" ? (
                      <p className=" text-justify w-full text-black">
                        {item.descripcion}{" "}
                      </p>
                    ) : (
                      <ul className=" text-black">
                        {listaDeValores.map((item, i) => (
                          <li
                            key={i}
                            className=" flex justify-start items-center"
                          >
                            <FontAwesomeIcon
                              icon={item.icon}
                              className=" w-4 text-[#b67f5b]"
                            />
                            <p className=" px-2 text-justify">{item.text}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </section>
          </article>
        </div>
      </main>
    </>
  );
}

export default AboutPage;
