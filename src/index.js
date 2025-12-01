import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import LoginPage from './Login';
// import Register from './Register';
import Register from './reg';
import Password from './Password'; 


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/reg" element={<Register />} />
        <Route path="/Password" element={<Password />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
