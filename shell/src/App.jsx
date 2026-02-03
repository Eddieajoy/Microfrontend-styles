import { useEffect } from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
  display: flex;
  gap: 30px;
`;

function App() {
  useEffect(() => {
    const handler = (event) => {
      document.querySelectorAll("iframe").forEach((iframe) => {
        iframe.contentWindow.postMessage(event.data, "*");
      });
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <Container>
      <iframe src="http://localhost:5174" width="250" height="220" />
      <iframe src="http://localhost:5175" width="250" height="220" />
      <iframe src="http://localhost:5176" width="250" height="220" />
    </Container>
  );
}

export default App;
