
import { useEffect, useState } from "react";

function BackendStatus() {
  const [message, setMessage] = useState("Checking backend...");

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div className="bg-blue-50 rounded-xl p-5 text-center">
      <h3 className="font-bold text-lg">Backend Status</h3>
      <p className="text-gray-600 mt-2">{message}</p>
    </div>
  );
}

export default BackendStatus;
