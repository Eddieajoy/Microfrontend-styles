import { useState } from "react";
import styled from "styled-components";

const PerfilUsuario = styled.div`
  border: 2px solid #28a745;
  padding: 16px;
  border-radius: 8px;
  width: 220px;
`;

const BotonEditar = styled.button`
  background-color: #28a745;
  color: white;
  padding: 8px;
  border-radius: 6px;
  border: none;
  margin-top: 10px;
  cursor: pointer;
`;

const Input = styled.input`
  padding: 6px;
  width: 100%;
  margin-top: 5px;
`;

function App() {
  const [nombre, setNombre] = useState("Juan");
  const [editando, setEditando] = useState(false);

  const manejarClick = () => {
    setEditando(!editando);
  };

  return (
    <PerfilUsuario>
      <h3>Usuario</h3>

      {editando ? (
        <Input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      ) : (
        <p>Nombre: {nombre}</p>
      )}

      <BotonEditar onClick={manejarClick}>
        {editando ? "Guardar" : "Editar"}
      </BotonEditar>
    </PerfilUsuario>
  );
}

export default App;


