import { useState, useEffect } from "react"
import { obtenerFanaticos } from "../services/fanaticoService"
import FanaticoTable from "../components/FanaticoTable";

function ListaFanaticos() {
    const [ fanaticos, setFanaticos] = useState([])
    
    useEffect(() => {
        cargarFanaticos()
    }, [])
    
    async function  cargarFanaticos() {
        const data = await obtenerFanaticos()
        setFanaticos(data)
        console.log(data)
    }


    return (
      <div className="container mt-5">
            <h1>Fanaticos registrados</h1>
            
            <FanaticoTable fanaticos={fanaticos} cargarFanaticos={cargarFanaticos} />
      </div>
    );
}

export default ListaFanaticos