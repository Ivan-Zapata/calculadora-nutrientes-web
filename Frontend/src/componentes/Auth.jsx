import React, { useState } from 'react';
import api from '../api';

const Auth = ({ onLoginSuccess }) => {
  const [esRegistro, setEsRegistro] = useState(false);
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ruta = esRegistro ? '/auth/register' : '/auth/login';
    try {
      console.log("Sending request to:", ruta, "with data:", formData);
      const res = await api.post(ruta, formData);
      console.log("Response received:", res);
      if (!esRegistro) {
        // Si es login, guardamos el token y el nombre
        localStorage.setItem('token', res.token);
        localStorage.setItem('userNombre', res.user.nombre);
        onLoginSuccess(); // Avisamos a App.js que ya entramos
      } else {
        alert("Registro exitoso, ahora inicia sesión");
        setEsRegistro(false);
      }
    } catch (err) {
      console.error("Error in handleSubmit:", err);
      console.error("Error response:", err.response);
      alert("Error: " + (err.response?.data?.msg || "Algo salió mal"));
    }
  };

  return (
    <div className="auth-contenedor">
      <h2>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
      <form onSubmit={handleSubmit} className="auth-formulario">
        {esRegistro && (
          <input type="text" placeholder="Nombre" className="auth-input" onChange={e => setFormData({...formData, nombre: e.target.value})} />
        )}
        <input type="email" placeholder="Email" className="auth-input" onChange={e => setFormData({...formData, email: e.target.value})} />
        <input type="password" placeholder="Contraseña" className="auth-input" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button type="submit" className="auth-btn-submit">
          {esRegistro ? 'Registrarse' : 'Entrar'}
        </button>
      </form>
      <button onClick={() => setEsRegistro(!esRegistro)} className="auth-btn-toggle">
        {esRegistro ? '¿Ya tienes cuenta? Entra' : '¿No tienes cuenta? Regístrate'}
      </button>
    </div>
  );
};

export default Auth;