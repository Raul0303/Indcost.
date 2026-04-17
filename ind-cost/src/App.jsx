import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Funcionarios from './Funcionarios';
import Relatorio from './Relatorio';
import Conta from './Conta';
import './App.css'; 

function App() {
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState({
    nome: "Gustavo Marinho",
    foto: "https://wicked-bronze-gxqy8bedbq.edgeone.app/marinho.png"
  });


  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar toggleTheme={toggleTheme} isDark={isDark} user={user} />

        <div className="app-container">
          <aside className="sidebar">
            <NavLink to="/" end><i className="fas fa-industry"></i> Produção</NavLink>
            <NavLink to="/Relatorio"><i className="fas fa-chart-line"></i> Relatórios</NavLink>
            <NavLink to="/custos"><i className="fas fa-dollar-sign"></i> Custos</NavLink>
            <NavLink to="/funcionarios"><i className="fas fa-users"></i> Funcionários</NavLink>
            <NavLink to="/conta"><i className="fas fa-user-circle"></i> Minha Conta</NavLink>
          </aside>

          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard isDark={isDark} />} />
              <Route path="/Relatorio" element={<Relatorio isDark={isDark} />} />
              <Route path="/conta" element={<Conta isDark={isDark} user={user} />} />
              <Route path="/funcionarios" element={
                <div className="funcionarios-page-container">
                  <Funcionarios isDark={isDark} />
                </div>
              } />
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;