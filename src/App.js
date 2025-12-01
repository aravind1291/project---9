// // import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./index.css";

// function App() {
//   const navigate = useNavigate();

//   // Combined state
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState({});

//   const isValidEmail = (email) =>
//     /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const handleLogin = () => {
//     const newErrors = {};
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     else if (!isValidEmail(formData.email)) newErrors.email = "Invalid email";

//     if (!formData.password.trim()) newErrors.password = "Password is required";

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     navigate("/Login", { state: { email: formData.email, password: formData.password } });
//   };

//   return (
//     <div className="w-25 mt-5 m-auto">
//       <h2 className="text-primary text-center p-3">Login Form</h2>
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           handleLogin();
//         }}
//       >
//         <div className="mt-3">
//           <label>Email</label>
//           <input
//             type="email"
//             name="email"
//             className="form-control"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//           {errors.email && <small className="text-danger">{errors.email}</small>}
//         </div>
//         <div className="mt-3">
//           <label>Password</label>
//           <input
//             type="password"
//             name="password"
//             className="form-control"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />
//           {errors.password && <small className="text-danger">{errors.password}</small>}
//         </div>
//         <div className="mt-3">
//           <button className="btn btn-primary w-100" type="submit">
//             Login
//           </button>
//         </div>
//       </form>
//       <div className="d-flex justify-content-between mt-2">
//         <button
//           className="btn btn-link p-0 link"
//           onClick={() => navigate("/Password")}
//           type="button"
//         >
//           Forgotten Password?
//         </button>
//         <button
//           className="btn btn-link p-0 link"
//           onClick={() => navigate("/Register")}
//           type="button"
//         >
//           New User?
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import Register from './Register';
import "./index.css";
function App() {
const navigate = useNavigate();
const [formData, setFormData] = useState({ email: "", password: "" });
const [errors, setErrors] = useState({});
const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };
const handleLogin = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(formData.email)) newErrors.email = "Please enter a valid email address";
     if (!formData.password.trim()) newErrors.password = "Password is required";
if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    navigate("/Login", { state: { email: formData.email, password: formData.password } });
  };
  return (
    <div className="w-25 mt-5 m-auto">
      <h2 className="text-primary text-center p-3">Login Form</h2>
      <form onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
      >
        <div className="mt-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>
        <div className="mt-3">
          <label>Password</label>
          <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} />
          {errors.password && <small className="text-danger">{errors.password}</small>}
        </div>
        <div className="mt-3">
          <button className="btn btn-primary w-100" type="submit">Login</button>
        </div>
      </form>
      <div className="d-flex justify-content-between mt-2">
        <button className="btn btn-link p-0 link" onClick={() => navigate("/Password")} type="button" >Forgotten Password?</button>
        {/* <button className="btn btn-link p-0 link" onClick={() => navigate("/Register")} type="button" >New User?</button> */}
        <button className="btn btn-link p-0 link" onClick={() => navigate("/reg")} type="button" >New User?</button>
      </div>
    </div>
    );
}
export default App;
