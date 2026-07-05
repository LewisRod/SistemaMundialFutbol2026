import { Routes, Route, BrowserRouter } from "react-router-dom";

import Home from "./pages/Home";
import RegistrarFanatico from "./pages/RegistrarFanatico";
import ListaFanatico from "./pages/ListaFanaticos";
import BuscarFanatico from "./pages/BuscarFanatico";
import Navbar from "./components/Navbar";
import EditarFanatico from "./pages/EditarFanatico";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registrar" element={<RegistrarFanatico />} />
        <Route path="/lista" element={<ListaFanatico />} />
        <Route path="/buscar" element={<BuscarFanatico />} />
        <Route path="/editar/:id" element ={<EditarFanatico/>}/>

      </Routes>
    </div>
  );
}

export default App;
