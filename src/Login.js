import { useState } from "react";
import background from "./assets/background.jpg";

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // Default role for signup
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      const user = users.find(
        (u) => u.username === username && u.password === password
      );
      if (user) onLogin(user);
      else alert("Invalid username or password");
    } else {
      // Signup
      if (users.find((u) => u.username === username)) {
        alert("Username already exists");
        return;
      }
      const newUser = { username, password, role };
      setUsers([...users, newUser]);
      alert("Signup successful! Please login.");
      setIsLogin(true);
      setUsername("");
      setPassword("");
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      >
        {/* Overlay to reduce background opacity */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

      {/* Login / Signup Form */}
      <form
        onSubmit={handleSubmit}
        className="relative bg-white bg-opacity-95 p-10 rounded-xl shadow-2xl w-96 space-y-6 z-10"
      >
        <h2 className="text-3xl font-bold text-center text-blue-900">
          {isLogin ? "Login" : "Signup"}
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Show role selection only on Signup */}
        {!isLogin && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="admin">Admin</option>
            <option value="student">Student</option>
          </select>
        )}

        <button
          type="submit"
          className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        <p className="text-center text-gray-700">
          {isLogin ? "New user?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 cursor-pointer font-medium hover:underline"
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
