// import { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// export default function SignUp() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await fetch("http://localhost/GALLERY-BACKEND/register.php", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, email, password }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         // Auto-login after signup
//         login({ name, email, role: "user" });
//         navigate("/"); // redirect to Gallery
//       } else {
//         setError(data.message || "Registration failed");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Server error, please try again");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="signup-page">
//       <form className="signup-card" onSubmit={handleSubmit}>
//         <h2>Create Your Account</h2>
//         <p>Join the gallery community ✨</p>

//         {error && <p className="error">{error}</p>}

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Signing up..." : "Sign Up"}
//         </button>

//         <p className="login-link">
//           Already have an account? <a href="/login">Login</a>
//         </p>
//       </form>
//     </div>
//   );
// }
