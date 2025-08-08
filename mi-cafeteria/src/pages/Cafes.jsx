import React from 'react';
import '../css/cafes.css'; 

const cafes = [
  {
    nombre: 'Espresso',
    descripcion: 'Café intenso y concentrado, servido en pequeñas dosis.',
    imagen: 'https://i.pinimg.com/736x/4c/28/e2/4c28e2420bf38c50120dba0cbaf42e8d.jpg',
  },
  {
    nombre: 'Cappuccino',
    descripcion: 'Café con leche espumosa, ideal para el desayuno.',
    imagen: 'https://i.pinimg.com/736x/89/4c/00/894c004f6639e96a03eeac087f4f9bb5.jpg',
  },
  {
    nombre: 'Café Hindú',
    descripcion: 'Café especiado con canela, cardamomo y jengibre. Inspirado en la tradición india.',
    imagen: 'https://i.pinimg.com/736x/bf/0e/12/bf0e128231b642ddb0acbd91fa606be0.jpg',
  },
  {
    nombre: 'Café Irlandés',
    descripcion: 'Café caliente con whisky irlandés y crema batida.',
    imagen: 'https://i.pinimg.com/1200x/d9/57/d4/d957d46e0c0a26cdc8ad514dc43f004b.jpg',
  },
  {
    nombre: 'Café Americano',
    descripcion: 'Café diluido con agua caliente, sabor suave y ligero.',
    imagen: 'https://i.pinimg.com/736x/46/c1/9b/46c19bbea528f3163e195ebae1ba7043.jpg',
  },
  {
    nombre: 'Café Bombón',
    descripcion: 'Café espresso mezclado con leche condensada. Dulce y cremoso.',
    imagen: 'https://i.pinimg.com/736x/b6/2e/7d/b62e7d3a79533a17467ca1d7a6ce961c.jpg',
  },
  {
    nombre: 'Mocca',
    descripcion: 'Café con leche, chocolate y un toque de crema. Ideal para los amantes del cacao.',
    imagen: 'https://i.pinimg.com/736x/0e/a8/62/0ea862a32c67b91de7308d36bb96b577.jpg',
  },
  {
    nombre: 'Latte',
    descripcion: 'Café suave con leche vaporizada y un toque de espuma.',
    imagen: 'https://i.pinimg.com/736x/36/79/38/367938f9213ae2fc3cd4ec3b3f6e8199.jpg',
  },
  {
    nombre: 'Latte Macchiato',
    descripcion: 'Leche caliente con una pequeña cantidad de espresso por encima.',
    imagen: 'https://i.pinimg.com/1200x/ff/fb/f2/fffbf2ff6caf46fdea4bdf3ca57020da.jpg',
  },
  {
    nombre: 'Cold Brew',
    descripcion: 'Café extraído en frío durante varias horas. Refrescante.',
    imagen: 'https://i.pinimg.com/736x/c2/f9/3e/c2f93ed00fca8c0fd808c94d2d965583.jpg',
  },
  {
    nombre: 'Smoothie de Café',
    descripcion: 'Bebida fría mezclada con café, leche y hielo. Energizante.',
    imagen: 'https://i.pinimg.com/736x/2b/02/8f/2b028feb81c4432710b992d6a6cfb2d7.jpg',
  },
  {
    nombre: 'Café de Especialidad',
    descripcion: 'Micro-lotes de café con sabores únicos y aromas complejos.',
    imagen: 'https://i.pinimg.com/1200x/6d/0b/0f/6d0b0f25194a05a902125be2bb6a3ee6.jpg',
  },
];

const Cafes = () => (
  <div className="container py-5">
    <h1>Nuestros Cafés</h1>
    <p>Variedades frías y calientes, cafeterías especiales:</p>
    <div className="cafes-grid">
      {cafes.map((cafe, index) => (
        <div className="cafe-card" key={index}>
          <img src={cafe.imagen} alt={cafe.nombre} className="cafe-img" />
          <h3>{cafe.nombre}</h3>
          <p>{cafe.descripcion}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Cafes;
