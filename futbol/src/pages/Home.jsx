import HomeCard from "../components/HomeCard";
import { useEffect, useState } from "react";
import { obtenerFanaticos } from "../services/fanaticoService";
import { obtenerClima } from "../services/climaService";

function Home() {
  const [fanaticos, setFanaticos] = useState([]);
  const [clima, setClima] = useState(null);

  useEffect(() => {
    cargarFanaticos();
    cargarClima()
  }, []);

  async function cargarFanaticos() {
    try {
      const data = await obtenerFanaticos();
      setFanaticos(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function cargarClima() {
    try {
      const data = await obtenerClima("Miami")
      setClima(data)
      console.log(data)
    } catch (error) {
      console.error(error)
    }
  }



  return (
    <div className="container mt-5">
      <h1 className="text-center fw-bold mb-3">Panel de administracion</h1>
      <p className="text-center text-muted fs-5">
        Sistema de administracion de fanaticos para el Mundial de Futbol 2026
      </p>
      <hr className="my-4" />

      <div className="row g-4 justify-content-center">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4 className="mb-4">Clima del proximo partido</h4>

                {clima ? (
                  <>
                    <h5> {clima.name}</h5>

                    <h2 className="display-5 fw-bold mt-3">
                      {clima.main.temp}°C
                    </h2>

                    <p className="text-capitalize fs-5">
                      {clima.weather[0].description}
                    </p>
                  </>
                ) : (
                  <p>Cargando clima...</p>
                )}
              </div>
            </div>
          </div>

          
          
          <div className="col-md-4">
            <HomeCard titulo="Fanaticos registrados" total={fanaticos.length} />
          </div>

          <div className="col-md-4">
            <HomeCard titulo="Boletos vendidos" total={fanaticos.length} />
          </div>
        </div>

      </div>



      <div className="card shadow border-0 mt-5">
        <div className="card-body text-center p-4">
          <h3 className="mb-4">Partidos para hoy</h3>
          <div className="row g-3 text-center">
            <div className="col-md-6">
              <div className="border rounded p-3 shadow-sm">
                <h5>🇦🇷 Argentina vs 🇧🇷 Brasil</h5>
                <p className="mb-1"> 3:00 PM</p>
                <small className="text-muted">Estadio Hard Rock</small>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 shadow-sm">
                <h5>🇪🇸 España vs 🇫🇷 Francia</h5>
                <p className="mb-1"> 6:00 PM</p>
                <small className="text-muted"> Arena Spotify</small>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 shadow-sm">
                <h5>🇩🇪 Alemania vs 🇮🇹 Italia</h5>
                <p className="mb-1">8:30 PM</p>
                <small className="text-muted">Estadio CocaCola</small>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 shadow-sm">
                <h5>🇺🇸 Estados Unidos vs 🇲🇽 Mexico</h5>
                <p className="mb-1">9:00 PM</p>
                <small className="text-muted">Estadio Miami</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
