import { use, useState } from "react";
import { obtenerFanaticos } from "../services/fanaticoService";

function FanaticoCard() {
  const [boleta, setBoleta] = useState("");
  const [fanatico, setFanatico] = useState(null)
  

  
  //para el get by id, el id sera el numero de la boleta
 async function handleBuscar() {
   try {
     const fanaticos = await obtenerFanaticos();

     const encontrado = fanaticos.find((item) => item.data.boleta === boleta);

     if (!encontrado) {
       alert("No se encontro ningun fanatico con esa boleta.");
       setFanatico(null);
       return;
     }

     setFanatico(encontrado);
   } catch (error) {
     if (error.message === "Error 429") {
       alert(
         "Bueno se bloquio la api. Intente nuevamente en unos minutos.",
       );
     } else {
       alert("Error al buscar el fanatico.");
     }

     console.error(error);
   }
 }
  

  return (
    <div className="mb-3">
      <label className="form-label">Codigo boleta</label>

      <input
        type="text"
        className="form-control"
        placeholder="Ej. A-3310"
        value={boleta}
        onChange={(e) => setBoleta(e.target.value)}
      />

      <button className="btn btn-primary" onClick={handleBuscar}>
        Buscar
      </button>

      {fanatico && (
        <div className="card mt-4">
          <div className="card-body">
            <h5>{fanatico.name}</h5>

            <p>
              <strong>Boleta:</strong> {fanatico.data.boleta}
            </p>

            <p>
              <strong>Pais:</strong> {fanatico.data.pais}
            </p>

            <p>
              <strong>Edad:</strong> {fanatico.data.edad}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default FanaticoCard;
