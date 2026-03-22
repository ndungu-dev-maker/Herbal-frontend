import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    const response = await fetch("https://herbal-backend-428b.onrender.com/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    setMessage(data.message || data.error);
  };

  // 🔹 SIGNUP
  const handleSignup = async (e) => {
    e.preventDefault();

    const response = await fetch("https://herbal-backend-428b.onrender.com//api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    setMessage(data.message || data.error);
  };

  return (
    <div>
      <h1>Login</h1>

      <form>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Sign In</button>
        <button onClick={handleSignup}>Sign Up</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;
