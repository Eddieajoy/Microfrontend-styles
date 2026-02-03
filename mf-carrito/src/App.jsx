import { useEffect, useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  border: 2px solid purple;
  padding: 16px;
  border-radius: 8px;
  width: 220px;
`;

const Item = styled.li`
  margin: 5px 0;
`;

function App() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const handler = (event) => {
      if (event.data?.producto) {
        setProductos((prev) => [...prev, event.data.producto]);
      }
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <Container>
      <h3>Carrito</h3>
      {productos.length === 0 ? (
        <p>Sin productos</p>
      ) : (
        <ul>
          {productos.map((p, i) => (
            <Item key={i}>{p}</Item>
          ))}
        </ul>
      )}
    </Container>
  );
}

export default App;

