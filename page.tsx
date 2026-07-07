export default function Home() {
  return (
    <main
      className="min-h-screen text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.70)), url('/fondo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >

      {/* Inicio */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">

        <img
          src="/logo.jpg"
          alt="MIR Lubricentro"
          className="w-48 mb-6"
        />


        <div className="flex flex-col gap-6 w-full max-w-md">


          {/* Lubricentro */}
          <div className="bg-black/70 p-6 rounded-xl text-center border border-blue-500 hover:scale-105 transition">

            <img
              src="/lubricentro.jpg"
              alt="Lubricentro"
              className="w-full h-52 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold text-blue-400">
              🔧 Lubricentro
            </h2>

            <ul className="mt-4 text-left text-gray-300 space-y-2">
              <li>✔ Cambio de aceite y filtros</li>
              <li>✔ Aceites</li>
              <li>✔ Refrigerante</li>
              <li>✔ Baterías</li>
              <li>✔ Accesorios y más</li>
              <li>✔ Atención a empresas</li>
            </ul>

          </div>



          {/* Taller */}
          <div className="bg-black/70 p-6 rounded-xl text-center border border-red-500 hover:scale-105 transition">

            <img
              src="/taller.jpg"
              alt="Taller Mecánico"
              className="w-full h-52 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold text-red-400">
              🛠️ Taller Mecánico
            </h2>

            <ul className="mt-4 text-left text-gray-300 space-y-2">
              <li>✔ Mecánica general</li>
              <li>✔ Frenos</li>
              <li>✔ Tren delantero</li>
              <li>✔ Embrague</li>
              <li>✔ Inyección electrónica nafta y diésel</li>
             <li>✔ Diagnóstico computarizado</li>
            </ul>

          </div>



          {/* Celulares */}
          <div className="bg-black/70 p-6 rounded-xl text-center border border-purple-500 hover:scale-105 transition">

            <img
              src="/celulares.jpg"
              alt="Reparación de celulares"
              className="w-full h-52 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold text-purple-400">
              📱 Reparación de Celulares
            </h2>

            <ul className="mt-4 text-left text-gray-300 space-y-2">
              <li>✔ Cambio de módulos</li>
              <li>✔ Cambio de baterías</li>
              <li>✔ Reparación de fallas</li>
              <li>✔ Conectores y mantenimiento</li>
            </ul>
<p className="mt-5 text-xl font-bold text-purple-300">
  📞 3476-546591 (Mica)
</p>
          </div>


        </div>


        <p className="mt-6 text-gray-300 text-lg">
          Taller Mecánico • Lubricentro • Reparación de Celulares
        </p>


        <a
          href="https://wa.me/5493414689339"
          target="_blank"
          className="mt-8 bg-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-700 hover:scale-105 transition"
        >
          💬 Contactanos por WhatsApp
        </a>

      </section>



      {/* Por qué elegirnos */}
      <section className="px-8 pb-20 text-center">

        <h2 className="text-3xl font-bold text-red-500">
          ¿Por qué elegirnos?
        </h2>


        <div className="grid md:grid-cols-4 gap-6 mt-10">

          <div>
            <h3 className="text-xl font-bold">🛡️ Confianza</h3>
            <p className="text-gray-300">
              Trabajamos con seriedad y responsabilidad.
            </p>
          </div>


          <div>
            <h3 className="text-xl font-bold">⚙️ Experiencia</h3>
            <p className="text-gray-300">
              Años de experiencia en el rubro.
            </p>
          </div>


          <div>
            <h3 className="text-xl font-bold">⭐ Calidad</h3>
            <p className="text-gray-300">
              Productos y servicios de calidad.
            </p>
          </div>


          <div>
            <h3 className="text-xl font-bold">🤝 Compromiso</h3>
            <p className="text-gray-300">
              Tu vehículo en buenas manos.
            </p>
          </div>

        </div>

      </section>
{/* Marcas */}
<section className="px-8 pb-20 text-center">

  <h2 className="text-3xl font-bold text-blue-400">
    🛢️ Marcas con las que trabajamos
  </h2>

  <div className="bg-black/70 p-6 rounded-xl max-w-md mx-auto mt-8 border border-blue-500">

    <p className="text-gray-300 text-lg">
      YPF • Gulf • Elaion • Castrol
      <br />
      y muchas marcas más.
    </p>

  </div>

</section>
{/* Horarios */}
<section className="px-8 pb-20 text-center">

  <h2 className="text-3xl font-bold text-red-500">
    ⏰ Horarios de Atención
  </h2>

  <div className="bg-black/70 p-6 rounded-xl max-w-md mx-auto mt-8 border border-gray-600">

    <p className="text-gray-300 text-lg">
      🗓️ Lunes a Viernes
      <br />
      Por la mañana de 08:30 a 13:00 hs y por la tarde de 15:00 a 19:00 hs
    </p>

    <p className="text-gray-300 text-lg mt-4">
      🗓️ Sábados
      <br />
      9:00 a 13:00 hs
    </p>

    <p className="text-gray-300 text-lg mt-4">
      ❌ Domingos cerrado
    </p>

  </div>

</section>

      {/* Redes */}
      <section className="bg-black/80 py-12 text-center">

        <h2 className="text-3xl font-bold text-red-500">
          Seguinos en nuestras redes
        </h2>


        <div className="flex flex-col md:flex-row justify-center gap-6 mt-8">

          <a
  href="https://www.instagram.com/mir_lubricentroricardone/"
  target="_blank"
  className="border border-gray-600 p-5 rounded-xl hover:border-red-500 transition"
>
  📸 Instagram
  <br />
  @mir_lubricentroricardone
</a>


          <a
  href="https://maps.app.goo.gl/HrhHhYZTj7tqujty6"
  target="_blank"
  className="border border-gray-600 p-5 rounded-xl hover:border-red-500 transition"
>
  📍 Ubicación
  <br />
  José Trivisono 1061
  <br />
  Ricardone, Santa Fe
</a>

        </div>

      </section>


    </main>
  );
}