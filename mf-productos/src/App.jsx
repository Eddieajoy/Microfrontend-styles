import styled from "styled-components";

const CardProducto = styled.div`
  border: 2px solid #007bff;
  padding: 16px;
  border-radius: 8px;
  width: 200px;
`;

const BotonComprar = styled.button`
  background-color: #007bff;
  color: white;
  padding: 10px;
  border-radius: 6px;
  border: none;
  margin-top: 10px;
`;

function App() {
  const comprarProducto = () => {
    window.parent.postMessage(
      {
        producto: "Producto - $10",
      },
      "*"
    );
  };

  return (
    <CardProducto>
      <h3>Producto</h3>
      <p>Precio: $10</p>
      <BotonComprar onClick={comprarProducto}>
        Comprar
      </BotonComprar>
    </CardProducto>
  );
}

export default App;

