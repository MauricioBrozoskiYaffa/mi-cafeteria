
import React from 'react';
import Tarjetas from '../components/Tarjetas';

const Home = ({ cambiarPagina }) => (
  <div className="container py-5">
    <h1>Bienvenidos a nuestra Cafetería</h1>
    <p>Descubrí un espacio cálido con café de calidad, meriendas deliciosas y buena energía.</p>
    <br />
    <hr />
    <Tarjetas cambiarPagina={cambiarPagina} />
  </div>
);

export default Home;
