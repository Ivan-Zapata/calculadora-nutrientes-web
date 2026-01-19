import React, { useState, useEffect } from 'react';
import CalculadoraNutricional from './componentes/CalculadoraNutricional';
import Auth from './componentes/Auth';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem('token'));
  });
  const [showAuth, setShowAuth] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userNombre');
    setIsLoggedIn(false);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowAuth(false);
    localStorage.removeItem('listaConsumoTemp');
  };

  return (
    <div className="App">
      <nav className="app-navbar">
        <span>{isLoggedIn ? `Bienvenido, ${localStorage.getItem('userNombre')}` : 'Calculadora de Nutrientes'}</span>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="app-btn-theme">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          {isLoggedIn ? (
            <button onClick={handleLogout} className="app-btn-logout">Cerrar Sesión</button>
          ) : (
            <button onClick={() => setShowAuth(true)} className="app-btn-login">Iniciar Sesión / Registrarse</button>
          )}
        </div>
      </nav>
      
      <CalculadoraNutricional isLoggedIn={isLoggedIn} isDarkMode={isDarkMode} />
      
      {showAuth && (
        <div className="app-modal">
          <div className="app-modal-content">
            <button onClick={() => setShowAuth(false)} className="app-modal-close">✕</button>
            <Auth onLoginSuccess={handleLoginSuccess} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
