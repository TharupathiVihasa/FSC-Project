// import { useState } from "react";
// import background from "./assets/background.jpg";

// function Login({ onLogin }) {
//   const [isLogin, setIsLogin] = useState(true);
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student"); // default role for signup

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (isLogin) {
//       // Login
//       const res = await fetch("http://localhost:5000/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password }),
//       });
//       const data = await res.json();

//       if (res.ok) {
//         onLogin(data.user);
//       } else {
//         alert(data.message);
//       }
//     } else {
//       // Signup
//       const res = await fetch("http://localhost:5000/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password, role }),
//       });
//       const data = await res.json();

//       if (res.ok) {
//         alert("Signup successful! Please login.");
//         setIsLogin(true);
//         setUsername("");
//         setPassword("");
//       } else {
//         alert(data.message);
//       }
//     }
//   };

//   return (
//     <div className="relative flex items-center justify-center h-screen">
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{ backgroundImage: `url(${background})` }}
//       >
//         <div className="absolute inset-0 bg-black opacity-30"></div>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         className="relative bg-white bg-opacity-95 p-10 rounded-xl shadow-2xl w-96 space-y-6 z-10"
//       >
//         <h2 className="text-3xl font-bold text-center text-blue-900">
//           {isLogin ? "Login" : "Signup"}
//         </h2>

//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           required
//         />

//         {!isLogin && (
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="admin">Admin</option>
//             <option value="student">Student</option>
//           </select>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
//         >
//           {isLogin ? "Login" : "Signup"}
//         </button>

//         <p className="text-center text-gray-700">
//           {isLogin ? "New user?" : "Already have an account?"}{" "}
//           <span
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-blue-600 cursor-pointer font-medium hover:underline"
//           >
//             {isLogin ? "Signup" : "Login"}
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import background from "./assets/background.jpg";

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // default role for signup
  const [student_number, setStudentNumber] = useState(""); // new field

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        onLogin(data.user);
      } else {
        alert(data.message);
      }
    } else {
      // Signup
      const res = await fetch("http://localhost:5000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role, student_number }),
      });
      const data = await res.json();

      if (res.ok) {
        alert("Signup successful! Please login.");
        setIsLogin(true);
        setUsername("");
        setPassword("");
        setStudentNumber("");
      } else {
        alert(data.message);
      }
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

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

        {!isLogin && role === "student" && (
          <input
            type="text"
            placeholder="Student Number"
            value={student_number}
            onChange={(e) => setStudentNumber(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        )}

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
