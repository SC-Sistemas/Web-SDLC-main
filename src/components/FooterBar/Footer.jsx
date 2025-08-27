import socials from "./socials";

// Imagenes
import SCImage from "../../assets/logo/nav-logo.png";

// Datos
import Instituto from "./infoInstituto";

//Links del path
import {
    ESTADOS_FINANCIEROS,
    CNSF_LINK,
    CONDUSEF_LINK,
    BURO_LINK,
    UNE,
} from "../../utils/paths";

//Logos
import CNSF from "../../assets/cnsf.png";
import CONDUSEF from "../../assets/condusef.png";
import BURO from "../../assets/buro.png";

const Footer = () => {
    return (
        <div className="bottom-[12px] left-0 h-full w-full bg-[var(--bg-color)] px-6 lg:px-12 pt-8 justify-center">
            <div className="flex flex-col lg:flex-row gap-10">

                {/* Primer bloque */}
                <div className="flex flex-col items-center gap-1 lg:w-[30%] lg:items-start lg:justify-center text-center lg:text-left">
                    <div className="flex justify-center lg:justify-center">
                        <img src={SCImage} className="w-10/12" />
                    </div>
                    <p className="lg:w-full">
                        Protege lo que más amas con un seguro de gastos médicos mayores.
                        Atención de primer nivel en el Centro Médico Excel, Tijuana.
                    </p>
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                        {socials.map((social) => (
                            <a
                                key={social.text}
                                className="flex h-[3rem] w-[3rem] items-center justify-center rounded-full bg-[var(--secondary-color)] p-2 text-[2rem]"
                            >
                                {social.icon}
                            </a>
                        ))}

                    </div>
                </div>

                {/* Segundo bloque */}
                <div className="flex flex-col lg:flex-row gap-6">

                    {/* Columna 1 */}
                    <div className="flex flex-col items-center gap-1 min-w-max text-center">
                        <h2 className="text-xl font-bold font-fuenteSC capitalize">
                            Sobre Seguros de las Californias
                        </h2>
                        {Instituto.map(({ text }) => (
                            <a
                                key={text}
                                className="text-lg text-slate-300 hover:text-[--hover-color] lg:text-base"
                            >
                                {text}
                            </a>
                        ))}
                        <a href={ESTADOS_FINANCIEROS}>
                            Estados Financieros
                        </a>
                    </div>


                    {/* Columna 2 */}
                    <div className="flex flex-col items-center text-center gap-1 min-w-max">
                        <h2 className="text-xl font-bold capitalize">Atención a clientes</h2>
                        <a className="hover:text-blue-gray-200" href={UNE}>UNE</a>
                        <a className="hover:text-blue-gray-200" href={BURO_LINK}>Buró</a>
                    </div>
                    <div className="flex flex-col items-center text-center gap-1 min-w-max">
                        <h2 className="text-xl font-bold capitalize mt-2">Contactos</h2>
                        <a className="hover:text-blue-gray-200 text-sm">
                            atencion.clientes1@segurosdelascalifornias.com
                        </a>
                        <a className="hover:text-blue-gray-200 text-sm">
                            ventas1@segurosdelascalifornias.com
                        </a>
                    </div>

                    {/* Columna 3 */}
                    <div className="flex flex-col items-center lg:items-start gap-1 min-w-max">
                        <h2 className="text-xl font-bold">Quién nos regula</h2>
                        <div className="w-full pt-2 flex justify-center lg:justify-start gap-3">
                            <a href={CNSF_LINK}>
                                <img src={CNSF} alt="Logo CNSF" className="w-8" />
                            </a>
                            <a href={CONDUSEF_LINK}>
                                <img src={CONDUSEF} alt="Logo CONDUSEF" className="w-8" />
                            </a>
                            <a href={BURO_LINK}>
                                <img src={BURO} alt="Logo Buró" className="w-8" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;

