import React, {useState} from "react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
function Register() {
    const [formData, setFormData] = useState({firstname: "", lastname: "", email: "", username: "", password: "", confirmpassword: "",});
      const [successMessage, setSuccessMessage] = useState('');
      const [errors, setErrors] = useState({});
      const navigate = useNavigate();
    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
 const handleRegister = (e) => {
    e.preventDefault();
    const newErrors = {};
// setTimeout(() => {
//   setSuccessMessage('');
// });
    
    if (!formData.firstname.trim()) newErrors.firstname = "Enter your Firstname";
    if (!formData.lastname.trim()) newErrors.lastname = "Enter your Lastname";
    if (!formData.email.trim()) newErrors.email = "Enter your Email";
    else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)
    ){
      newErrors.email = "Please enter a valid email";
     }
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
   setErrors({});
   setSuccessMessage("User Registration successful!");
   setFormData({firstname: "", lastname: "", email: "", username: "", password: "", confirmpassword: ""});
setTimeout(() => {
  setSuccessMessage('');
  navigate("/login");
}, 3000);
};
return (
    <Box
      component="form" onSubmit={handleRegister}
    //   sx={{ '& > :not(style)': { m: 5, width: '25ch' } }}
    sx={{height: '100vh',display: 'flex',alignItems: 'center',justifyContent: 'center',flexDirection: 'column', gap: 2,
      }}
      noValidate
      autoComplete="off"
    >
     <h3 className="text-primary text-center p-3">Registration Form</h3>
     {successMessage && (
        <p style={{ color: "green"}}>{successMessage}</p>
     )}
      <TextField id="outlined-name-1" label="First Name" name="firstname" value={formData.firstname} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.firstname} helperText={errors.firstname}  variant="outlined" />
      <TextField id="outlined-name-2" label="Last Name" name="lastname" value={formData.lastname} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.lastname} helperText={errors.lastname} variant="outlined" />
      <TextField id="outlined-name-3" label="Email" name="email" type="email" value={formData.email} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.email} helperText={errors.email}  />
      <TextField id="outlined-name-username" label="Username" name="username" value={formData.username} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.username} helperText={errors.username} variant="outlined" />
      <TextField id="outlined-name-4" label="Password" name="password" value={formData.password} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.password} type="password" helperText={errors.password} variant="outlined" />
      <TextField id="outlined-name-5" label="Confirm Password" type="password"  name="confirmpassword" value={formData.confirmpassword} sx={{ width: '400px', height: '80px' }} onChange={handleChange} error={!!errors.confirmpassword} helperText={errors.confirmpassword} variant="outlined" />
      <Button className="btn btn-primary" type="submit">Register</Button>
      </Box>
    );
}
export default Register;
