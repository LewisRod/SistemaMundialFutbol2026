import { eliminarFanatico } from "../services/fanaticoService";
import { useNavigate } from "react-router-dom";

function FanaticoTable({ fanaticos, cargarFanaticos }) {

  const navigate = useNavigate()
  
  async function handleEliminar(id) {
    try {
      await eliminarFanatico(id);

      alert("El fanático fue eliminado correctamente.");

      cargarFanaticos();
    } catch (error) {
      if (error.message === "Error 429") {
        alert(
          "La API alcanzó el limite de solicitudes. Intente nuevamente en unos minutos.",
        );
      } else {
        alert("Ocurrió un error al eliminar el fanático.");
      }

      console.error(error);
    }
  }

  return (
    <table className="table table-striped mt-4">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Boleta</th>
          <th>Pais</th>
          <th>Edad</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {fanaticos.map((fanatico) => (
          <tr key={fanatico.id}>
            <td>{fanatico.name}</td>
            <td>{fanatico.data.boleta}</td>
            <td>{fanatico.data.pais}</td>
            <td>{fanatico.data.edad}</td>

            <td>
              <button className="btn btn-warning btn-sm me-2" onClick={() => navigate(`/editar/${fanatico.id}`)}>
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleEliminar(fanatico.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FanaticoTable;
