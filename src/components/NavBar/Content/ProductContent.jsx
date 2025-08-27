const ProductosContent = () => {
    return (
        <div
            className="absolute left-0 top-full hidden group-hover:flex w-screen bg-gray-100 shadow-lg z-50"
            role="menu"
        >
            {/* Columna izquierda */}
            <div className="w-1/4 border-r border-gray-300 bg-gray-200">
                <ul>
                    <li className="px-4 py-2 bg-blue-600 text-white cursor-pointer">
                        <a href="/servicios">Seguros de Gastos Médicos</a>
                    </li>
                </ul>
            </div>

            {/* Columna derecha */}
            <div className="w-3/4 px-6 py-4">
                <ul>
                    <li className="py-2 text-black font-fuenteSC font-bold ">
                        Productos Individuales
                    </li>
                    <li className="font-fuenteSC hover:underline cursor-pointer">
                        <a href="/delascalifornias">De las Californias</a>
                    </li>
                    <li className="font-fuenteSC hover:underline cursor-pointer">
                        <a href="/basicoestandarizado">Basico Estandarizado de GMM</a>
                    </li>
                    <li className="py-2 text-black font-fuenteSC font-bold cursor-pointer">
                        Productos Coletivos
                    </li>
                    <li className=" text-gray-500 cursor-pointer font-fuenteSC ">
                        * En creacion *
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default ProductosContent;
