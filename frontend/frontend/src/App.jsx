import { useState } from "react";
import { testBackend } from "./api/testApi";

function App() {
  const [message, setMessage] = useState("");

  const connectBackend = async () => {
    try {
      await testBackend();
      setMessage("Connected");
    } catch {
      setMessage("This site can't be reached");
    }
  };

  return (
    <div>
      <h1>Intelligent Personal Stylist</h1>
      <button onClick={connectBackend}>Connect Backend</button>
      <p>{message}</p>
    </div>
  );
}

export default App;