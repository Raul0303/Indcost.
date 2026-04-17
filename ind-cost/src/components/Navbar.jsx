import React from 'react';
import { Link } from 'react-router-dom';
export default function Navbar({ toggleTheme, isDark, user }) {
  return (
    <header>
      <div className="logo">
        {}
        <img src="/indcost_logo.png" alt="indcost logo" style={{ height: '150px' }} />
      </div>
      <div className="header-actions">
        <button id="themeToggle" onClick={toggleTheme} title="Alternar Tema Escuro">
          <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
        <button title="Notificações">
          <i className="fas fa-bell"></i>
        </button>
        <Link to="./Conta" className="avatar-link" title={`Minha Conta (${user.nome})`}>
  <img 
    id="nav-avatar" 
    src={user.foto} 
    alt={`Avatar de ${user.nome}`} 
    className="avatar" 
  />
</Link>
      </div>
    </header>
  );
}