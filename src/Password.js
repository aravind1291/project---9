// import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// import './index.css';

// function Password() {
//     const [username, setUsername] = useState('');
//     const[oldPassword, setOldPassword] = useState('')
//     const[newPassword, setNewPassword] = useState('')
//     const[confirmNewPassword, setConfirmNewPassword] = useState('')
//     // const navigate = useNavigate();
//     const handlePassword = () => {
//   if (!oldPassword || !newPassword || !confirmNewPassword) {
//     alert('Please enter all the details');
//     return;
//   }
// if (oldPassword === newPassword){
//     alert('This Password already used');
//     return;
// }
//   if (newPassword !== confirmNewPassword) {
//     alert('New password and Confirm New password does not matched!');
//     return;
//   }


//   alert('Password Changed Successfully');

// };


//  return(
//         <>
//         <div className="w-25 m-auto">
//             <h2 className="text-primary text-center p-3">Password Change Form</h2>
//             <form onSubmit={(e) => { e.preventDefault(); handlePassword(); }}>
//                 <div className='mt-3'>
//                 <label>Username</label>
//                 <input type="textbox" className="form-control" value={username} onChange={(e)=>{setUsername(e.target.value)}} required/>
//                 </div>
//                 <div className='mt-3'>
//                 <label>Old Password</label>
//                 <input type="password" className="form-control" value={oldPassword} onChange={(e)=>{setOldPassword(e.target.value)}} required/>
//                 </div>
//                 <div className='mt-3'>
//                 <label>New Password</label>
//                 <input type="password" className="form-control" value={newPassword} onChange={(e)=>{setNewPassword(e.target.value)}} required/>
//                 </div>
//                 <div className='mt-3'>
//                 <label>Confirm New Password</label>
//                 <input type="password" className="form-control" value={confirmNewPassword} onChange={(e)=>{setConfirmNewPassword(e.target.value)}} required/>
//                 </div>
//                 <div className='mt-3'>
//                 <button className='btn btn-primary w-100' onClick={handlePassword}>Submit</button>
//             </div>
//           </form>
//          </div>
//         </>
//         )
//     }
// export default Password;
import React, { useState } from 'react';
import './index.css';
import { useNavigate } from "react-router-dom";
function Password() {
  const [formData, setFormData] = useState({username: '',oldPassword: '',newPassword: '',confirmNewPassword: '',successMessage: ''});
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({
      ...prev,
      [name]: '' 
    }));
  };

  const handlePassword = () => {
    const { username, oldPassword, newPassword, confirmNewPassword } = formData;
    const newErrors = {};
    if(!username) newErrors.username = 'Username is required';
    if (!oldPassword) newErrors.oldPassword = 'Old password is required';
    if (!newPassword) newErrors.newPassword = 'New password is required';
    if (!confirmNewPassword) newErrors.confirmNewPassword = 'Please confirm the new password';
    if (oldPassword && newPassword && oldPassword === newPassword)
      newErrors.newPassword = 'This password is already used';
    if (newPassword && confirmNewPassword && newPassword !== confirmNewPassword)
      newErrors.confirmNewPassword = 'Confirm Password does not matched with New Password';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccessMessage('');
      return;
    }

   
  if (Object.keys(newErrors).length > 0) {
  setErrors(newErrors);
  
  return;
}
setSuccessMessage('Password changed successfully!');

setFormData((prev) => ({
  ...prev,
  successMessage: "Password changed successfully!"
}));

setErrors({}); 
setFormData({username: '',oldPassword: '',newPassword: '',confirmNewPassword: ''});
setTimeout(() => {
  setSuccessMessage('');
  navigate("/login");
}, 3000);
setErrors({});
  };
return (
    <div className="w-25 m-auto">
      <h2 className="text-primary text-center p-3">Password Change Form</h2>
      {successMessage && (
    <p className="text-center text-success">{successMessage}</p>
  )}
      <form onSubmit={(e) => { e.preventDefault(); handlePassword(); }}>
        <div className='mt-3'>
          <label>Username</label>
          <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} />
          {errors.username && <p className="text-danger">{errors.username}</p>}
        </div>
        <div className='mt-3'>
          <label>Old Password</label>
          <input type="password" name="oldPassword" className="form-control" value={formData.oldPassword} onChange={handleChange} />
          {errors.oldPassword && <p className="text-danger">{errors.oldPassword}</p>}
        </div>
        <div className='mt-3'>
          <label>New Password</label>
          <input type="password" name="newPassword" className="form-control" value={formData.newPassword} onChange={handleChange} />
          {errors.newPassword && <p className="text-danger">{errors.newPassword}</p>}
        </div>
        <div className='mt-3'>
          <label>Confirm New Password</label>
          <input type="password" name="confirmNewPassword" className="form-control" value={formData.confirmNewPassword} onChange={handleChange} />
          {errors.confirmNewPassword && <p className="text-danger">{errors.confirmNewPassword}</p>}
        </div>
        <div className='mt-3'>
        <button className='btn btn-primary w-100'>Submit</button>
        </div>
      </form>
    </div>
  );
}
export default Password;


