import { useEffect, useState } from "react";
type APIResponse = { message: string };

function App() {
  const [message, setMessage] = useState<string>("Loading...");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/handler");

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data: APIResponse = await response.json();

        setMessage(data.message);
      } catch (error) {
        setMessage("Unable to connect to backend");
      }
    };

    fetchData();
  }, []);

  return (
    <main>
      <h1>React + TypeScript + Go</h1>
      <p>{message}</p>
    </main>
  );
}

export default App;