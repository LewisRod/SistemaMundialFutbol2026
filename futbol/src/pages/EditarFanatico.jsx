import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerFanaticoPorId } from "../services/fanaticoService";
import { editarFanatico } from "../services/fanaticoService";

function EditarFanatico() {
  const { id } = useParams();
  const [nombre, setNombre] = useState("");
  const [boleta, setBoleta] = useState("");
  const [pais, setPais] = useState("");
  const [edad, setEdad] = useState("");

  useEffect(() => {
    cargarFanatico();
  }, []);

  async function cargarFanatico() {
    const data = await obtenerFanaticoPorId(id);

    setNombre(data.name);
    setBoleta(data.data.boleta);
    setPais(data.data.pais);
    setEdad(data.data.edad);
  }
    
async function handleActualizar(e) {
  e.preventDefault();

  const fanatico = {
    nombre,
    boleta,
    pais,
    edad,
  };

  try {
    await editarFanatico(id, fanatico);

    alert("El fanático fue actualizado correctamente.");

    setNombre("");
    setBoleta("");
    setPais("");
    setEdad("");
  } catch (error) {
    if (error.message === "Error 429") {
      alert(
        "La api se te bloquio amol. Intenta horita en unos minutos.",
      );
    } else {
      alert("error al actualizar el fanatico.");
    }

    console.error(error);
  }
}

  return (
    <div className="container mt-5">
      <h1>Editar fanatico</h1>

      <form onSubmit={handleActualizar}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>

          <input
            type="text"
            className="form-control"
            placeholder="Ingrese el nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <label className="form-label">Boleta</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ej. A-3310"
            value={boleta}
            onChange={(e) => setBoleta(e.target.value)}
          />

          <label className="form-label">Pais</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ingrese el pais"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
          />

          <label className="form-label">Edad</label>
          <input
            type="number"
            className="form-control"
            placeholder="Ingrese la edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
          />

          <button type="submit" className="btn btn-warning">
            Actualizar
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditarFanatico;
