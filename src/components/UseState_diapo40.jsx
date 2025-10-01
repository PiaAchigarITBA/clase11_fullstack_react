import { useState } from "react";

function VariablesDeEstado() {
  // Número (int)
  const [contador, setContador] = useState(0);

  //   Texto (string)
  const [nombre, setNombre] = useState("Popis");

  // Booleano
  const [esVisible, setEsVisible] = useState(true);

    // Array
    const [mascotas, setMascotas] = useState(["Popis", "Pipe", "Michi"])

    // Objeto
    const [usuario, setUsuario] = useState({ nombre: "Lara", edad: 30 })

  const handlerContador = (e) => {
    console.log(e);
    setContador(contador + 1);
  };

  return (
    <div>
      <h2>Estados con distintos tipos de datos</h2>
      <p>
        <strong>Contaros(int)</strong>
        {contador}
      </p>
      <button onClick={handlerContador}>Incrementar contador</button>
      <p>
        <strong>Nombre (string):</strong> {nombre}
      </p>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Cambiar nombre"
      />
      <p>
        <strong>Visible (boolean):</strong> {esVisible ? "Sí" : "No"}
      </p>
      <button onClick={() => setEsVisible(!esVisible)}>
        Cambiar visibilidad
      </button>

      <p><strong>Mascotas (array):</strong> {mascotas.join(", ")}</p>
      <button onClick={() => setMascotas([...mascotas, "Michi2"])}>Agregar mascota</button>

      <p><strong>Usuario (objeto):</strong> {usuario.nombre} ({usuario.edad} años)</p>
      <button onClick={() => setUsuario({ nombre: "Juan", edad: usuario.edad + 1 })}>
        Cambiar usuario
      </button>
    </div>
  );
}

export default VariablesDeEstado;
