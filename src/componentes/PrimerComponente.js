import React, { useState } from 'react';

export const PrimerComponente = () => {
  const [nombre, setNombre] = useState("JUAN JOSE GOMEZ");

  const cambiarNombre = () => {
    setNombre("Jjose web");
  };

  return (
    <div>
      <h2>Este es mi primer componente</h2>
      <p>Mi nombre es {nombre}</p>
      <button onClick={cambiarNombre}>Cambiar nombre</button>
    </div>
  );
};