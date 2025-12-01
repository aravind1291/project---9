import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './index.css';

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state;
  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) {
    navigate('/');
    return null;
    }
    setTimeout(() => {
  // setSuccessMessage('');
  navigate("/login");
}, 4000);

  return (
    <div className='mt-5 text-center lgn'>
      <h4>User Login details</h4>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Password:</strong> {user.password}</p> 
    </div>
    
);
}

export default LoginPage;
