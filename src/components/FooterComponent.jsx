/** Importaciones de react */
import { Link } from "react-router-dom";

/** Valores usados */
import { ESTADOS_FINANCIEROS, CNSF_LINK, CONDUSEF_LINK, BURO_LINK } from "../utils/paths";

/** Imagenes usadas */
import CNSF from "../assets/cnsf.png";
import CONDUSEF from "../assets/condusef.png";
import BURO from "../assets/buro.png"

function FooterComponent() {
  return (
    <>
      <footer className=" bg-[#19589e] text-white text-lg">
        <div className=" flex sm:flex-row flex-col sm:justify-around justify-center my-10">
          {/*Seccion oculta 
          Muestra los estados financieros de cada año*/}
          <section className="m-2">
            <div className=" font-bold ">
              <h1>Legales</h1>
              <ul className=" font-extralight">
                <li>
                  <Link
                    className=" hover:text-blue-gray-200"
                    to={ESTADOS_FINANCIEROS}
                  >
                    Estados Financieros
                  </Link>
                </li>
              </ul>
            </div>
          </section>

          {/*Atencion a usuarios */}
          <section className="m-2">
            <div className=" font-bold ">
              <h1>Atencion de Usuarios</h1>
              <ul className=" font-extralight">
                <li>
                  <Link to={"UNE"}>UNE</Link>
                </li> <li>
                  <Link to={"BURO"}>BURO</Link>
                </li>
              </ul>
            </div>
          </section>

          <section className=" m-2">
            <div className=" font-bold ">
              <h1>Contacto</h1>
              <ul className=" font-extralight">
                <li>
                  <Link to={""}></Link>
                </li>
                <li>
                  <Link to={""}>info@segurosdelascalifornias.com</Link>
                </li>
              </ul>
            </div>
          </section>

          <section className="m-3">
            <div className="font-bold">
              <h1>Quién nos regula</h1>
              <div className="w-full py-3 flex">
                <Link to={CNSF_LINK}>
                  <img src={CNSF} alt="Logo CNSF" className="mr-3 w-8" />
                </Link>
                <Link to={CONDUSEF_LINK}>
                  <img src={CONDUSEF} alt="Logo CONDUSEF" className="mx-3 w-8" />
                </Link>
                <Link to={BURO_LINK}>
                  <img src={BURO} alt="Logo Buró" className="mx-3 w-8" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </footer>
    </>
  );
}

export default FooterComponent;
