
import React from 'react';


const Navbar = ({ cambiarPagina }) => (
  <nav className="bg-light py-3 border-bottom">
    <div className="container">
      <div className="d-flex justify-content-between align-items-center">
        <span className="navbar-brand fw-bold fs-4" role="button" onClick={() => cambiarPagina('inicio')}>
          MB Cafeteria
        </span>
        <ul className="nav justify-content-end">
          <li className="nav-item">
            <span className="nav-link active" role="button" onClick={() => cambiarPagina('inicio')}>Inicio</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" role="button" onClick={() => cambiarPagina('cafes')}>Nuestros Cafés</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" role="button" onClick={() => cambiarPagina('menu')}>Menú</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" role="button" onClick={() => cambiarPagina('nosotros')}>Sobre Nosotros</span>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

export default Navbar;

