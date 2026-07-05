import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom shadow">
      <div className="container-fluid px-4 d-flex justify-content-between align-items-center ;">
        <NavLink to="/" className="navbar-brand">
          Sistema Mundial de Futbol 2026
        </NavLink>

        <div className="navbar-nav  d-flex flex-row gap-3">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-danger" : "")}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/registrar"
            className={({ isActive }) => (isActive ? "text-danger" : "")}
          >
            Registrar
          </NavLink>

          <NavLink
            to="/lista"
            className={({ isActive }) => (isActive ? "text-danger" : "")}
          >
            Fanaticos
          </NavLink>

          <NavLink
            to="/buscar"
            className={({ isActive }) => (isActive ? "text-danger" : "")}
          >
            Buscar
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
