import { useState } from "react";
import { registrarFanatico } from "../services/fanaticoService";

function FanaticoForm() {
  const [nombre, setNombre] = useState("");
  const [boleta, setBoleta] = useState("");
  const [pais, setPais] = useState("");
  const [edad, setEdad] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      nombre.trim() === "" ||
      boleta.trim() === "" ||
      pais.trim() === "" ||
      edad.trim() === ""
    ) {
      alert("Tienes que llenar todos los campos miop");
      return;
    }

    if (Number(edad) <= 0 || Number(edad) >= 115) {
      alert("Ponga su edad, sea serio compa");
      return;
    }

    if (boleta.trim().length != 6) {
      alert(
        "En la boleta va la letra de su fila de asientos, luego guion y el numero. Ej. B-0000",
      );
      return;
    }

    const fanatico = {
      nombre,
      boleta,
      pais,
      edad,
    };

    try {
      const data = await registrarFanatico(fanatico);

      alert("Fanatico registrado correctamente");

      console.log(data);
      setNombre("");
      setBoleta("");
      setPais("");
      setEdad("");
    } catch (error) {
      if (error.message === "Error 429") {
        alert(
          "La API se te bloquio. Intenta horita en unos minutos.",
        );
      } else {
        alert("Error al registrar el fanatico.");
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <br />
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

        <button type="submit" className="btn btn-primary">
          Registrar
        </button>
      </div>
    </form>
  );
}

export default FanaticoForm;
