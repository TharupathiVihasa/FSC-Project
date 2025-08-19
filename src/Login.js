

// import { useState } from "react";
// import background from "./assets/background.jpg";

// function Login({ onLogin }) {
//   const [isLogin, setIsLogin] = useState(true);
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [student_number, setStudentNumber] = useState(""); 
//   const [email, setEmail] = useState("");
//   const [verificationCode, setVerificationCode] = useState("");
//   const [codeSent, setCodeSent] = useState(false);
//   const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
//   const [resetCode, setResetCode] = useState("");
//   const [newPassword, setNewPassword] = useState("");

//   const resetForm = () => {
//     setUsername(""); 
//     setPassword(""); 
//     setEmail(""); 
//     setStudentNumber(""); 
//     setVerificationCode(""); 
//     setRole("student"); 
//     setCodeSent(false); 
//     setForgotPasswordMode(false);
//     setResetCode("");
//     setNewPassword("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (forgotPasswordMode) {
//       if (!resetCode) {
//         // Send reset code
//         const res = await fetch("http://localhost:5000/auth/forgot-password", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ username, email }),
//         });
//         const data = await res.json();
//         if (res.ok) alert("Reset code sent to your email");
//         else alert(data.message);
//       } else {
//         // Reset password
//         const res = await fetch("http://localhost:5000/auth/reset-password", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ username, code: resetCode, newPassword }),
//         });
//         const data = await res.json();
//         if (res.ok) {
//           alert("Password reset successful! You can now login.");
//           resetForm();
//           setIsLogin(true);
//         } else alert(data.message);
//       }
//       return;
//     }

//     if (isLogin) {
//       // Normal login
//       const res = await fetch("http://localhost:5000/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password }),
//       });
//       const data = await res.json();
//       if (res.ok) onLogin(data.user);
//       else alert(data.message);
//     } else {
//       // Signup logic
//       if (role === "admin" && !codeSent) {
//         const res = await fetch("http://localhost:5000/auth/signup", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ username, password, role, email }),
//         });
//         const data = await res.json();
//         if (res.ok) {
//           alert("Verification code sent to email");
//           setCodeSent(true);
//         } else alert(data.message);
//       } else if (role === "admin" && codeSent) {
//         const res = await fetch("http://localhost:5000/auth/verify-code", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ username, code: verificationCode }),
//         });
//         const data = await res.json();
//         if (res.ok) {
//           alert("Admin verified! You can now login.");
//           resetForm();
//           setIsLogin(true);
//         } else alert(data.message);
//       } else {
//         // Student signup
//         const res = await fetch("http://localhost:5000/auth/signup", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ username, password, role, student_number }),
//         });
//         const data = await res.json();
//         if (res.ok) {
//           alert("Signup successful! Please login.");
//           resetForm();
//           setIsLogin(true);
//         } else alert(data.message);
//       }
//     }
//   };

//   return (
//     <div className="relative flex items-center justify-center h-screen">
//       <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${background})` }}>
//         <div className="absolute inset-0 bg-black opacity-30"></div>
//       </div>

//       <form onSubmit={handleSubmit} className="relative bg-white bg-opacity-95 p-10 rounded-xl shadow-2xl w-96 space-y-6 z-10">
//         <h2 className="text-3xl font-bold text-center text-blue-900">
//           {forgotPasswordMode ? (resetCode ? "Reset Password" : "Forgot Password") : (isLogin ? "Login" : "Signup")}
//         </h2>

//         {!forgotPasswordMode && !isLogin && (
//           <div className="flex justify-between mb-4">
//             <label className="flex items-center space-x-2">
//               <input type="radio" name="role" value="admin" checked={role === "admin"} onChange={(e) => setRole(e.target.value)} className="h-4 w-4 text-blue-600"/>
//               <span className="text-gray-700 font-medium">Admin</span>
//             </label>
//             <label className="flex items-center space-x-2">
//               <input type="radio" name="role" value="student" checked={role === "student"} onChange={(e) => setRole(e.target.value)} className="h-4 w-4 text-blue-600"/>
//               <span className="text-gray-700 font-medium">Student</span>
//             </label>
//           </div>
//         )}

//         {!forgotPasswordMode && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}
//         {!forgotPasswordMode && !resetCode && <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}

//         {!forgotPasswordMode && !isLogin && role === "student" && <input type="text" placeholder="Student Number" value={student_number} onChange={(e) => setStudentNumber(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}

//         {!forgotPasswordMode && !isLogin && role === "admin" && !codeSent && <input type="email" placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}

//         {!forgotPasswordMode && !isLogin && role === "admin" && codeSent && <input type="text" placeholder="Enter Verification Code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}

//         {forgotPasswordMode && resetCode && (
//           <>
//             <input type="text" placeholder="Enter Reset Code" value={resetCode} onChange={(e) => setResetCode(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
//             <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
//           </>
//         )}

//         <button type="submit" className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
//           {forgotPasswordMode ? (resetCode ? "Reset Password" : "Send Code") : (isLogin ? "Login" : "Signup")}
//         </button>

//         <p className="text-center text-gray-700">
//           {!forgotPasswordMode ? (
//             <>
//               {isLogin ? (
//                 <>
//                   New user? <span onClick={() => { setIsLogin(false); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Signup</span> | 
//                   <span onClick={() => { setForgotPasswordMode(true); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline ml-2">Forgot Password?</span>
//                 </>
//               ) : (
//                 <>Already have an account? <span onClick={() => { setIsLogin(true); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Login</span></>
//               )}
//             </>
//           ) : (
//             <span onClick={() => { setForgotPasswordMode(false); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Back to Login</span>
//           )}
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
  const [role, setRole] = useState("student");
  const [student_number, setStudentNumber] = useState(""); 
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const resetForm = () => {
    setUsername(""); 
    setPassword(""); 
    setEmail(""); 
    setStudentNumber(""); 
    setVerificationCode(""); 
    setRole("student"); 
    setCodeSent(false); 
    setForgotPasswordMode(false);
    setResetCode("");
    setNewPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Forgot password
    if (forgotPasswordMode) {
      if (!resetCode) {
        const res = await fetch("http://localhost:5000/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email }),
        });
        const data = await res.json();
        if (res.ok) alert("Reset code sent to your email");
        else alert(data.message);
      } else {
        const res = await fetch("http://localhost:5000/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, code: resetCode, newPassword }),
        });
        const data = await res.json();
        if (res.ok) {
          alert("Password reset successful! You can now login.");
          resetForm();
          setIsLogin(true);
        } else alert(data.message);
      }
      return;
    }

    // Login
    if (isLogin) {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) onLogin(data.user);
      else alert(data.message);
    } else {
      // Signup logic
      if (!codeSent) {
        // Admin or Student initial signup
        const res = await fetch("http://localhost:5000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            password,
            role,
            email,
            student_number: role === "student" ? student_number : undefined,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          alert("Verification code sent to email. Please verify.");
          setCodeSent(true);
        } else alert(data.message);
      } else {
        // Verify code
        const res = await fetch("http://localhost:5000/auth/verify-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, code: verificationCode }),
        });
        const data = await res.json();
        if (res.ok) {
          alert(`${role.charAt(0).toUpperCase() + role.slice(1)} verified! You can now login.`);
          resetForm();
          setIsLogin(true);
        } else alert(data.message);
      }
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${background})` }}>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

      <form onSubmit={handleSubmit} className="relative bg-white bg-opacity-95 p-10 rounded-xl shadow-2xl w-96 space-y-6 z-10">
        <h2 className="text-3xl font-bold text-center text-blue-900">
          {forgotPasswordMode ? (resetCode ? "Reset Password" : "Forgot Password") : (isLogin ? "Login" : "Signup")}
        </h2>

        {/* Role selection */}
        {!forgotPasswordMode && !isLogin && (
          <div className="flex justify-between mb-4">
            <label className="flex items-center space-x-2">
              <input type="radio" name="role" value="admin" checked={role === "admin"} onChange={(e) => setRole(e.target.value)} className="h-4 w-4 text-blue-600"/>
              <span className="text-gray-700 font-medium">Admin</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="role" value="student" checked={role === "student"} onChange={(e) => setRole(e.target.value)} className="h-4 w-4 text-blue-600"/>
              <span className="text-gray-700 font-medium">Student</span>
            </label>
          </div>
        )}

        {/* Username & Password */}
        {!forgotPasswordMode && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}
        {!forgotPasswordMode && !resetCode && <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>}

        {/* Student fields */}
        {!forgotPasswordMode && !isLogin && role === "student" && !codeSent && (
          <>
            <input type="text" placeholder="Student Number" value={student_number} onChange={(e) => setStudentNumber(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
          </>
        )}

        {/* Admin email */}
        {!forgotPasswordMode && !isLogin && role === "admin" && !codeSent && (
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
        )}

        {/* Verification code input */}
        {!forgotPasswordMode && !isLogin && codeSent && (
          <input type="text" placeholder="Enter Verification Code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
        )}

        {/* Forgot password */}
        {forgotPasswordMode && resetCode && (
          <>
            <input type="text" placeholder="Enter Reset Code" value={resetCode} onChange={(e) => setResetCode(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
            <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
          </>
        )}

        <button type="submit" className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
          {forgotPasswordMode ? (resetCode ? "Reset Password" : "Send Code") : (isLogin ? "Login" : "Signup")}
        </button>

        <p className="text-center text-gray-700">
          {!forgotPasswordMode ? (
            <>
              {isLogin ? (
                <>
                  New user? <span onClick={() => { setIsLogin(false); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Signup</span> | 
                  <span onClick={() => { setForgotPasswordMode(true); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline ml-2">Forgot Password?</span>
                </>
              ) : (
                <>Already have an account? <span onClick={() => { setIsLogin(true); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Login</span></>
              )}
            </>
          ) : (
            <span onClick={() => { setForgotPasswordMode(false); resetForm(); }} className="text-blue-600 cursor-pointer font-medium hover:underline">Back to Login</span>
          )}
        </p>
      </form>
    </div>
  );
}

export default Login;
