import React, { useState } from 'react';

import './App.css';


import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cafes from './pages/Cafes';
import Menu from './pages/Menu';
import Nosotros from './pages/Nosotros';


function App() {
  const [pagina, setPagina] = useState('inicio');

  const renderSeccion = () => {
  switch (pagina) {
    case 'inicio':
      return <Home cambiarPagina={setPagina} />;
    case 'cafes':
      return <Cafes />;
    case 'menu':
      return <Menu />;
    case 'nosotros':
      return <Nosotros />;
    case 'contacto':
      return <Contacto />;
    default:
      return <Home cambiarPagina={setPagina} />;
  }
};

  return (
    <>
      <Navbar cambiarPagina={setPagina} />
      <div className="min-vh-100 py-3">
        {renderSeccion()}
      </div>
      <Footer />
    </>
  );
}

export default App;
