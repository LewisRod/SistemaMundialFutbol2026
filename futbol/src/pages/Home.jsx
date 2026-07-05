import HomeCard from "../components/HomeCard";
import { useEffect, useState } from "react";
import { obtenerFanaticos } from "../services/fanaticoService";

function Home() {
  const [fanaticos, setFanaticos] = useState([]);

  useEffect(() => {
    cargarFanaticos();
  }, []);

  async function cargarFanaticos() {
    try {
      const data = await obtenerFanaticos();
      setFanaticos(data);
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className="container mt-5">
      <h1 className="text-center fw-bold mb-3">Panel de administracion</h1>
      <p className="text-center text-muted fs-5">
        Sistema de administracion de fanaticos para el Mundial de Futbol 2026.
      </p>
      <hr className="my-4" />

      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
            <HomeCard titulo="Fanaticos registrados" total={fanaticos.length} />
        </div>

        <div className="col-md-4">
            <HomeCard titulo="Boletos vendidos" total={fanaticos.length} />
        </div>

        <div className="col-md-4">
            <HomeCard titulo="Partidos para hoy" total={4} />
        </div>
      </div>
    </div>
  );
}

export default Home;
