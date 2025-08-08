import React from "react";
import '../css/tarjetas.css';

const Tarjetas = ({ cambiarPagina }) => (
  <div className="row row-cols-1 row-cols-md-3 g-4">
    <div className="col">
      <div className="card h-100">
        <img src="https://i.pinimg.com/736x/de/fc/7c/defc7cf51442ee66c8509f8fb54394ab.jpg" className="card-img-top" alt="cafés" />
        <div className="card-body">
          <h5 className="card-title">Nuestros Cafés</h5>
          <p className="card-text">Café caliente, frío y de especialidad para todos los gustos.</p>
          <button onClick={() => cambiarPagina('cafes')} className="btn btn-outline-primary">Ver más</button>
        </div>
      </div>
    </div>

    <div className="col">
      <div className="card h-100">
        <img src="https://i.pinimg.com/736x/50/f7/5b/50f75b2003b5b1d1ae7ad468eb01ca01.jpg" className="card-img-top" alt="menú" />
        <div className="card-body">
          <h5 className="card-title">Nuestro Menú</h5>
          <p className="card-text">Desde meriendas saludables hasta delicias dulces y tentadoras.</p>
          <button onClick={() => cambiarPagina('menu')} className="btn btn-outline-primary">Descubrir</button>
        </div>
      </div>
    </div>

    <div className="col">
      <div className="card h-100">
        <img src="https://i.pinimg.com/736x/fd/8f/26/fd8f260fbd8e3ffc0dd2a2b3a2fd6351.jpg" className="card-img-top" alt="nosotros" />
        <div className="card-body">
          <h5 className="card-title">Sobre Nosotros</h5>
          <p className="card-text">Conocé nuestra historia, cómo empezamos y nuestra pasión por el café.</p>
          <button onClick={() => cambiarPagina('nosotros')} className="btn btn-outline-primary">Saber más</button>
        </div>
      </div>
    </div>
  </div>
);

export default Tarjetas;

