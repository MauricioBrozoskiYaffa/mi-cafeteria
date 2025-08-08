import React from 'react';
import '../css/menu.css';

const Menu = () => {
  
  const categorias = ['Light', 'Sin TACC', 'Dulce', 'Combinados', 'Proteicos', 'Saludables', 'Keto'];

  
  const opciones = {
    Light: [
      { nombre: 'Desayuno Light 1', descripcion: 'Opción ligera con infusion a elegir', img: 'https://www.trainerclub.es/wp-content/uploads/30.jpg'},
      { nombre: 'Desayuno Light 2', descripcion: 'Opción ligera con infusion a elegir', img: 'https://web-app-prod-01.nyc3.cdn.digitaloceanspaces.com/ryf_media/4iXItCTptk3SEJ8ur4mNnl0YfAstvuLFKSmM4zan.png' },
      { nombre: 'Desayuno Light 3', descripcion: 'Opción ligera con infusion a elegir', img: 'https://i.pinimg.com/736x/5c/6b/c2/5c6bc25266d405458c469d4471f6378a.jpg' },
    ],
    'Sin TACC': [
      { nombre: 'Desayuno Sin TACC 1', descripcion: 'Sin gluten con infusion a elegir', img: 'https://i.pinimg.com/1200x/e1/07/46/e107460d6aedb7bb8511513eaaa13129.jpg' },
      { nombre: 'Desayuno Sin TACC 2', descripcion: 'Sin gluten con infusion a elegir', img: 'https://i.pinimg.com/736x/b7/60/c4/b760c4c953fccd977a742b1315168634.jpg' },
      { nombre: 'Desayuno Sin TACC 3', descripcion: 'Sin gluten con infusion a elegir', img: 'https://i.pinimg.com/736x/55/60/73/55607388adbe9566ef588368df21fd6a.jpg' },
    ],
    Dulce: [
      { nombre: 'Desayuno Dulce 1', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/736x/d0/9d/56/d09d56254da1e8399570c100da461e29.jpg' },
      { nombre: 'Desayuno Dulce 2', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/1200x/06/12/93/061293d01f9f2879393bbd4f14646398.jpg' },
      { nombre: 'Desayuno Dulce 3', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/1200x/78/30/ea/7830eaf321d33b0610736bbb42e98a4d.jpg' },
      { nombre: 'Desayuno Dulce 4', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/1200x/83/9d/c5/839dc59d1012603a1370630850e917d5.jpg' },
      { nombre: 'Desayuno Dulce 5', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/736x/7c/a0/c2/7ca0c2f3fad36d5e6a45cbf76af92d4e.jpg' },
      { nombre: 'Desayuno Dulce 6', descripcion: 'Dulce y delicioso con infusion a elegir', img: 'https://i.pinimg.com/736x/46/97/68/469768998b8e7ca8c13ccd9a5b4651a4.jpg' },
    ],
    Combinados: [
      { nombre: 'Desayuno Combinado 1', descripcion: 'Variedad combinada con infusion a elegir', img: 'https://i.pinimg.com/736x/bd/c9/35/bdc935ea456cc961ced5c3c6af9f795c.jpg' },
      { nombre: 'Desayuno Combinado 2', descripcion: 'Variedad combinada con infusion a elegir', img: 'https://i.pinimg.com/736x/ca/57/35/ca5735f8e662b6e2e0f596bc1b602e89.jpg' },
      { nombre: 'Desayuno Combinado 3', descripcion: 'Variedad combinada con infusion a elegir', img: 'https://i.pinimg.com/1200x/61/e5/c7/61e5c7985480e55cfccd1b815de904d9.jpg' },
    ],
    Proteicos: [
      { nombre: 'Desayuno Proteico 1', descripcion: 'Alto en proteínas con infusion a elegir', img: 'https://i.pinimg.com/736x/0c/89/be/0c89bed2d98f2a576046cbf6bc109302.jpg' },
      { nombre: 'Desayuno Proteico 2', descripcion: 'Alto en proteínas con infusion a elegir', img: 'https://i.pinimg.com/1200x/a6/28/b6/a628b66f359532edf7e63a2ed4b0c287.jpg' },
      { nombre: 'Desayuno Proteico 3', descripcion: 'Alto en proteínas con infusion a elegir', img: 'https://i.pinimg.com/736x/e0/d6/c2/e0d6c2a693e59769d1b76bc5ae035750.jpg' },
    ],
    Saludables: [
      { nombre: 'Desayuno Saludable 1', descripcion: 'Opción saludable con infusion a elegir', img: 'https://www.circuitogastronomico.com/wp-content/uploads/2021/07/confiterianupora1-1024x683.jpg' },
      { nombre: 'Desayuno Saludable 2', descripcion: 'Opción saludable con infusion a elegir', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcwcdSco39yTUJeTy_a3nmzxkvSzhjVomgBA&s' },
    ],
    Keto: [
      { nombre: 'Desayuno Keto 1', descripcion: 'Bajo en carbohidratos con infusion a elegir', img: 'https://i.pinimg.com/1200x/d7/5f/f8/d75ff87a755abf000932cee0d2ced79c.jpg' },
      { nombre: 'Desayuno Keto 2', descripcion: 'Bajo en carbohidratos con infusion a elegir', img: 'https://i.pinimg.com/1200x/f3/58/09/f358092ef6ce5abeb0c9a56c7359ac3e.jpg' },
      { nombre: 'Desayuno Keto 3', descripcion: 'Bajo en carbohidratos con infusion a elegir', img: 'https://i.pinimg.com/736x/89/b5/f2/89b5f25ad564fbd4af679ae9f4c09f78.jpg' },
    ],
  };

  
  const opcionesMerienda = {};
  Object.keys(opciones).forEach(cat => {
    opcionesMerienda[cat] = opciones[cat].map((item, i) => ({
      nombre: item.nombre.replace('Desayuno', 'Merienda'),
      descripcion: item.descripcion,
      img: item.img,
    }));
  });

  return (
  <div className="container py-5">
    <h1 className="mb-4 text-center">Menú de Desayunos y Meriendas</h1>
    <br />

    {categorias.map((categoria) => (
      <div key={categoria} className="mb-5">
        <hr />
        <h2>{categoria}</h2>
        <br />

        <div className="d-flex flex-wrap gap-4">
          {opciones[categoria] && opciones[categoria].length > 0 && opciones[categoria].map((op, index) => (
            <div
              key={index}
              style={{
                width: 'calc(33% - 1rem)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '10px',
              }}
            >
              <img src={op.img} alt={op.nombre} className='menu-imagen' style={{ width: '100%', borderRadius: '8px' }} />
              <h5 className="mt-2">{op.nombre}</h5>
              <p>{op.descripcion}</p>
              <p><strong>Infusión a elegir</strong></p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

};

export default Menu;
