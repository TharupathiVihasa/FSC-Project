import { useState } from "react";

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true); // toggle between login & signup
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // only used for signup
  const [users, setUsers] = useState([]); // store users locally

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      const user = users.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        onLogin(user);
      } else {
        alert("Invalid username or password");
      }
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
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          {isLogin ? "Login" : "Signup"}
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none"
          required
        />

        {!isLogin && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none"
          >
            <option value="admin">Admin</option>
            <option value="student">Student</option>
          </select>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        <p className="text-center text-gray-600">
          {isLogin ? "New user?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 cursor-pointer"
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
