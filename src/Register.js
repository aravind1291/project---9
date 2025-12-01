// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./index.css";
// function Register() {
//   const [firstname, setFirstname] = useState("");
//   const [lastname, setLastname] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmpassword, setConfirmpassword] = useState("");
//   const navigate = useNavigate();
//   const isValidEmail = (email) => {
//     return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
//   };
//   const handleRegister = () => {
//     if (
//       !firstname ||
//       !lastname ||
//       !email ||
//       !username ||
//       !password ||
//       !confirmpassword
//     ) {
//       alert("Please enter all the details");
//       return;
//     }
//     if (!isValidEmail(email)) {
//       alert("Please enter a valid email address");
//       return;
//     }
//     if (password !== confirmpassword) {
//       alert("Password does not matched");
//       return;
//     }
//     alert("User Registration successful!");

//     navigate("/success", {
//       state: {
//         firstname,
//         lastname,
//         email,
//         username,
//         password,
//         confirmpassword,
//       },
//     });
//   };
//   return (
//     <>
//       <div className="w-25 m-auto">
//         <h2 className="text-primary text-center p-3">Registration Form</h2>
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             handleRegister();
//           }}
//         >
//           <div className="mt-3">
//             <label>FirstName</label>
//             <input
//               type="textbox"
//               className="form-control"
//               value={firstname}
//               onChange={(e) => {
//                 setFirstname(e.target.value);
//               }}
//               required
//             />
//           </div>
//           <div className="mt-3">
//             <label>LastName</label>
//             <input
//               type="textbox"
//               className="form-control"
//               value={lastname}
//               onChange={(e) => {
//                 setLastname(e.target.value);
//               }}
//               required
//             />
//           </div>
//           <div className="mt-3">
//             <label>Email</label>
//             <input
//               type="email"
//               className="form-control"
//               value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//               }}
//               required
//             />
//           </div>
//           <div className="mt-3">
//             <label>Username</label>
//             <input
//               type="textbox"
//               className="form-control"
//               value={username}
//               onChange={(e) => {
//                 setUsername(e.target.value);
//               }}
//               required
//             />
//           </div>

//           <div className="mt-3">
//             <label>Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => {
//                 setPassword(e.target.value);
//               }}
//               required
//             />
//           </div>
//           <div className="mt-3">
//             <label>Confirm Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={confirmpassword}
//               onChange={(e) => {
//                 setConfirmpassword(e.target.value);
//               }}
//               required
//             />
//           </div>
//           <div className="mt-3">
//             <button className="btn btn-primary w-100" onClick={handleRegister}>
//               Register
//             </button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// }
// export default Register;
import React, { useState } from "react";
import "./index.css";

function Register() {
  const [formData, setFormData] = useState({firstname: "", lastname: "", email: "", username: "", password: "", confirmpassword: "",});
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});
  const isValidEmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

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

    setSuccessMessage(""); 
  };

  const handleRegister = () => {
    const newErrors = {};

    
    if (!formData.firstname.trim()) newErrors.firstname = "Enter your Firstname";
    if (!formData.lastname.trim()) newErrors.lastname = "Enter your Lastname";
    if (!formData.email.trim()) newErrors.email = "Enter your Email";
    else if (!isValidEmail(formData.email)) newErrors.email = "Please enter a valid email";

    if (!formData.username.trim()) newErrors.username = "Enter your Username";
    if (!formData.password.trim()) newErrors.password = "Enter your Password";
    if (!formData.confirmpassword.trim()) {
      newErrors.confirmpassword = "Confirm your Password";
    } else if (formData.password !== formData.confirmpassword) {
      newErrors.confirmpassword = "Confirm Password does not matched with Password";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSuccessMessage("User Registration successful!");

    
    setFormData({firstname: "", 
                 lastname: "", 
                 email: "",
                 username: "", 
                 password: "", 
                 confirmpassword: "",});

    setErrors({});
  };

  return (
    <div className="w-25 m-auto">
      <h2 className="text-primary text-center p-3">Registration Form</h2>

      {successMessage && (
        <p className="text-center text-success fw-bold">{successMessage}</p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister();
        }}
      >
        {["firstname", "lastname", "email", "username", "password", "confirmpassword"].map(
          (field) => (
            <div className="mt-3" key={field}>
              <label className="text-capitalize">
                {field === "confirmpassword"
                  ? "Confirm Password"
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input type={
                  field === "email"
                    ? "email"
                    : field.includes("password")
                    ? "password"
                    : "text"
                }
                className="form-control"
                name={field}
                value={formData[field]}
                onChange={handleChange}
              />
              {errors[field] && (
                <small className="text-danger">{errors[field]}</small>
              )}
            </div>
          )
        )}

        <div className="mt-3">
          <button className="btn btn-primary w-100" type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}

export default Register;
