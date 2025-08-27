export default function Servicios() {
  const visible = false;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <section className="w-full max-w-5xl p-8 bg-white rounded-lg shadow-lg">
        <h1 className="font-fuenteSC text-4xl font-semibold text-center mb-4 text-[#19589e]">
          Productos de Gastos Médicos
        </h1>
        <p className="font-fuenteSC text-lg text-center text-gray-600 mb-10">
          Catálogo de productos que ofrece Seguros de las Californias
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Productos Individuales */}
          <div className="bg-white border border-blue-200 rounded-xl shadow-lg hover:shadow-xl p-6">
            <h2 className="text-xl font-bold text-[#19589e] mb-4">Productos Individuales</h2>
            <a href='/delascalifornias'>
              <div className="transition transform hover:scale-105 bg-blue-100 border border-blue-300 rounded-md p-5 text-[#19589e] font-bold">
                De la Californias
              </div>
            </a>
          </div>

          {/* Básicos Estandarizados */}
          <div className="bg-white border border-blue-200 rounded-xl shadow-lg hover:shadow-xl p-6">
            <h2 className="text-xl font-bold text-[#19589e] mb-4">Básicos Estandarizados</h2>
            <a href='/basicoestandarizado'>
              <div className="transition transform hover:scale-105 bg-blue-100 border border-blue-300 rounded-md p-5 text-[#19589e] font-bold">
                Producto Básico Estandarizado
              </div>
            </a>
          </div>
        </div>

        {visible && (
          <>
            <p className="text-lg mb-4">
              Los Seguros Básicos Estandarizados tienen como objetivo fortalecer la cultura del seguro y ampliar sus beneficios, permitiendo que un mayor sector de la población acceda a protección financiera ante imprevistos.
            </p>
            <p className="text-lg mb-4">
              Estos seguros están diseñados para cumplir con los requisitos normativos vigentes y garantizar una cobertura esencial, proporcionando asistencia médica básica y otros beneficios clave. Su estructura simplificada facilita la contratación y el acceso a servicios de salud, promoviendo la inclusión financiera y la protección de los asegurados.
            </p>
            <br />
            <div className="grid grid-cols-2 gap-4">
              {/* Izquierda */}
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-[#19589e] border-2 border-blue-500 inline-block px-2 rounded-md">
                  Coberturas:
                </h2>
                <ul className="list-disc pl-6">
                  <li className="text-lg font-semibold">Renta Diaria por Hospitalización:</li>
                  <p className="text-lg">
                    Recibe un apoyo económico por cada día de hospitalización, ayudándote a mitigar los gastos no cubiertos por la póliza.
                  </p>

                  <li className="text-lg font-semibold mt-2">Indemnización por diagnóstico o tratamiento:</li>
                  <p className="text-lg">
                    Otorgamos una indemnización fija tras el diagnóstico o tratamiento de condiciones específicas cubiertas.
                  </p>
                </ul>
              </div>

              {/* Derecha */}
              <div>
                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-[#19589e] border-2 border-blue-500 inline-block px-2 rounded-md">
                    Temporalidad:
                  </h2>
                  <p className="text-lg">1 año.</p>
                </div>

                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-[#19589e] border-2 border-blue-500 inline-block px-2 rounded-md">
                    Moneda:
                  </h2>
                  <p className="text-lg">Nacional. (Pesos Mexicanos)</p>
                </div>

                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-[#19589e] border-2 border-blue-500 inline-block px-2 rounded-md">
                    Aceptación de edad:
                  </h2>
                  <p className="text-lg">0 - 64 años.</p>
                </div>
              </div>
            </div>

            <div className="text-center mb-8">
              <p>
                La suma asegurada se proporciona conforme al Salario Mínimo Mensual General Vigente de la Ciudad de México.
              </p>
            </div>
            <br />

            {/* Sección de PDFs en una sola fila */}
            <div className="flex justify-between items-start mt-8 space-x-4">
              {/* Solicitud de Seguro */}
              <div className="w-1/2 text-center">
                <h4 className="text-2xl font-semibold mb-4 text-[#19589e]">Solicitud de Seguro</h4>
                <iframe src="/resource/solicitud_de_seguro.pdf" className="w-full h-[500px] border rounded-lg shadow-md"></iframe>
                <p className="mt-2">
                  <a href="/resource/solicitud_de_seguro.pdf" target="_blank" className="text-blue-500 underline">
                    Ver Solicitud de Seguro
                  </a>
                </p>
              </div>

              {/* Condiciones Generales */}
              <div className="w-1/2 text-center">
                <h4 className="text-2xl font-semibold mb-4 text-[#19589e]">Condiciones Generales</h4>
                <iframe src="/resource/condiciones_generales.pdf" className="w-full h-[500px] border rounded-lg shadow-md"></iframe>
                <p className="mt-2">
                  <a href="/resource/condiciones_generales.pdf" target="_blank" className="text-blue-500 underline">
                    Ver Condiciones Generales
                  </a>
                </p>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}