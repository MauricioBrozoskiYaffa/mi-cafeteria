import React from 'react';
import '../css/nosotros.css';

const Nosotros = () => (
  <div className="nosotros container py-5">
    <h1 className="mb-4 text-center">Nuestra Historia</h1>

    <div className="row align-items-center mb-5">
      <div className="col-md-6">
        <img
          src="https://i.pinimg.com/736x/15/96/b9/1596b99a8baede0ec0f82628b2eb7cfc.jpg"
          alt="Orígenes de MB Cafetería"
          className="img-fluid rounded shadow"
        />
      </div>
      <div className="col-md-6">
        <p>
          MB Cafetería nació en 2020, en el corazón de un barrio lleno de vida, de la mano de dos amigos unidos por el amor al café. Todo comenzó en una cocina pequeña, donde probábamos granos y tostados con métodos caseros y muchas ganas de aprender.
        </p>
        <p>
          Soñábamos con más que solo vender café: queríamos crear un espacio donde cada taza contara una historia, donde la gente se sintiera en casa. Hoy, seguimos honrando ese propósito en cada detalle.
        </p>
      </div>
    </div>

    <h2 className="mb-4 text-center">Selección Artesanal de Nuestros Cafés</h2>

    <div className="row align-items-center mb-5 flex-md-row-reverse">
      <div className="col-md-6">
        <img
          src="https://i.pinimg.com/1200x/e1/ae/ca/e1aeca80cd335f41a636590b87bc4b9e.jpg"
          alt="Selección de granos de café"
          className="img-fluid rounded shadow"
        />
      </div>
      <div className="col-md-6">
        <p>
          Cada grano que servimos ha sido cuidadosamente seleccionado de fincas responsables en Colombia, Brasil y Guatemala. Trabajamos directamente con productores que valoran la sostenibilidad, el comercio justo y la calidad.
        </p>
        <p>
          Nuestro proceso incluye catas semanales, tostado artesanal y controles que garantizan un perfil de sabor balanceado, con notas naturales a cacao, frutos rojos o caramelo.
        </p>
      </div>
    </div>

    <h2 className="mb-4 text-center">Pasión por lo Hecho con Amor</h2>

    <div className="row align-items-center mb-5">
      <div className="col-md-6">
        <img
          src="https://i.pinimg.com/1200x/57/96/c9/5796c9a08d7d7cb6c6a45e4851d1dca3.jpg"
          alt="Baristas preparando café"
          className="img-fluid rounded shadow"
        />
      </div>
      <div className="col-md-6">
        <p>
          Nuestro equipo de baristas está formado por personas apasionadas, capacitadas en métodos de extracción, arte latte y atención personalizada. Cada bebida se prepara con dedicación, cuidando temperatura, molienda y presentación.
        </p>
        <p>
          MB Cafetería es más que un lugar: es una experiencia que queremos compartir con vos, todos los días.
        </p>
      </div>
    </div>
  </div>
);

export default Nosotros;
