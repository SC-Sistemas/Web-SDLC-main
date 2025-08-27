import React from "react";
import SlideComponent from "../components/SlideComponent";
import MenuImage from "../assets/familyMenu.png"

function HomePage() {
  return (
    <div className="relative isolate px-0 lg:px-0">
      <div className="flex flex-col-reverse lg:flex-row items-start max-w-full mx-0 pt-24 pb-4">
        {/* Texto a la izquierda */}
        <div className="w-full lg:w-1/2 px-6 z-10 pt-32">
          <div className="mb-6 hidden sm:flex sm:justify-start">
            <div className="relative rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              Únete a nuestra red de asegurados.
              <a href="#" className="font-semibold text-indigo-600 ml-1">
                <span className="absolute inset-0" aria-hidden="true"></span>
                Leer más <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-gray-900 mb-6">
            Seguros para todos
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            En Seguros de las Californias, cuidamos de ti y de los que más amas. Nuestra cobertura de gastos médicos mayores está diseñada para darte tranquilidad, respaldo y acceso a atención de calidad cuando más lo necesitas.
          </p>

          <div className="flex gap-x-6">
            <a
              href="#"
              className="rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline focus:ring-2 focus:ring-indigo-600"
            >
              Empezar ahora
            </a>
            <a href="#" className="text-sm font-semibold text-gray-900">
              Saber más <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Imagen a la derecha bajada y pegada a la izquierda */}
        <div className="w-full lg:w-1/2 relative h-[600px] mt-8 lg:mt-0">
          {/* Gradientes de desvanecimiento */}
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-white via-white/70 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-white via-white/50 to-transparent z-10 pointer-events-none" />

          {/* Imagen */}
          <img
            src={MenuImage}
            alt="Seguro médico"
            className="w-full h-full object-cover object-top object-left"
          />
        </div>
      </div>

      {/* Elemento decorativo inferior */}
      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        ></div>
      </div>
      <div>
        <div className="bg-white sm:py-0">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Conoce Seguro de las Californias</h2>
              <p className="mt-2 text-lg/8 text-gray-600">Learn how to grow your business with our expert advice.</p>
            </div>
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              <article className="flex max-w-xl flex-col items-start justify-between">
                <div className="flex items-center gap-x-4 text-xs">
                  <time datetime="2020-03-16" className="text-gray-500">Mar 16, 2020</time>
                  <a href="#" className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">Marketing</a>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                    <a href="#">
                      <span className="absolute inset-0"></span>
                      Boost your conversion rate
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.</p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <img src="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" class="size-10 rounded-full bg-gray-50" />
                  <div className="text-sm/6">
                    <p className="font-semibold text-gray-900">
                      <a href="#">
                        <span class="absolute inset-0"></span>
                        Michael Foster
                      </a>
                    </p>
                    <p className="text-gray-600">Co-Founder / CTO</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

export default HomePage;
