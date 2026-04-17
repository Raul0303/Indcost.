import React, { useState, useEffect } from 'react';
import './Conta.css';

function Conta({ isDark, toggleTheme }) {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showSenhaInput, setShowSenhaInput] = useState(false);
  const [novaSenha, setNovaSenha] = useState('');
  const [form, setForm] = useState({});

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const response = await fetch('http://localhost/indcost/api_conta.php', { credentials: 'include' });
      const data = await response.json();
      setDados(data);
      setForm(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className={`conta-page ${isDark ? 'dark-mode' : ''}`}>
      
      {/* Banner de Topo */}
      <div className="profile-header-card">
        <div className="profile-banner"></div>
        <div className="profile-main-info">
          <div className="avatar-container"><img src={dados.foto_url} alt="User" /></div>
          <div className="text-container">
            <p className="role-text">{dados.cargo}</p>
            <h2>{dados.nome}</h2>
            <div className="badges-row">
              <span className="badge-status">Ativo</span>
              <span className="badge-dept">{dados.setor}</span>
            </div>
          </div>
          <button className="btn-edit-profile" onClick={() => setEditMode(!editMode)}>
            <i className="fas fa-edit"></i> {editMode ? 'Cancelar' : 'Editar Perfil'}
          </button>
        </div>
      </div>

      <div className="conta-grid">
        
        {/* Card: Informações Pessoais */}
        <div className="conta-card">
          <h3><i className="fas fa-id-card"></i> Informações Pessoais</h3>
          <div className="info-row">
            <span className="label">Nome Completo:</span>
            {!editMode ? <span className="val">{dados.nome}</span> : <input className="edit-input" value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} />}
          </div>
          <div className="info-row">
            <span className="label">Email:</span>
            {!editMode ? <span className="val">{dados.email}</span> : <input className="edit-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />}
          </div>
          <div className="info-row">
            <span className="label">Telefone:</span>
            {!editMode ? <span className="val">{dados.telefone || '(12) 98888-1111'}</span> : <input className="edit-input" value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})} />}
          </div>
          <div className="info-row">
            <span className="label">Data de Nascimento:</span>
            {!editMode ? <span className="val">03/03/1988</span> : <input type="date" className="edit-input" value={form.data_nascimento} onChange={e => setForm({...form, data_nascimento: e.target.value})} />}
          </div>
          <div className="info-row">
            <span className="label">Gênero:</span>
            {!editMode ? <span className="val">{dados.genero || 'Masculino'}</span> : 
              <select className="edit-input" value={form.genero} onChange={e => setForm({...form, genero: e.target.value})}>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
              </select>
            }
          </div>
          <div className="info-row">
            <span className="label">URL da Foto:</span>
            <span className="val-url">{dados.foto_url}</span>
          </div>
        </div>

        {/* Card: Segurança e Login */}
        <div className="conta-card">
          <h3><i className="fas fa-shield-alt"></i> Segurança e Login</h3>
          <div className="info-row">
            <span className="label">Nome de Usuário:</span>
            <span className="val">{dados.username || 'gustavo_op'}</span>
          </div>
          <div className="info-row">
            <span className="label">Senha:</span>
            <span className="val">********** <button className="btn-action" onClick={() => setShowSenhaInput(true)}><i className="fas fa-lock"></i> Alterar</button></span>
          </div>

          {showSenhaInput && (
            <div className="senha-box-modern">
                <input type="password" placeholder="Digite a nova senha" value={novaSenha} onChange={e => setNovaSenha(e.target.value)} />
                <div className="senha-actions">
                    <button className="btn-confirm" onClick={() => {}}><i className="fas fa-check"></i> Salvar Nova Senha</button>
                    <button className="btn-cancel" onClick={() => setShowSenhaInput(false)}><i className="fas fa-times"></i> Cancelar</button>
                </div>
            </div>
          )}

          <div className="info-row">
            <span className="label">Autenticação (2FA):</span>
            <span className="val">
              <span className="tag-verde">Ativado</span> 
              <button className="btn-action"><i className="fas fa-cog"></i> Configurar</button>
            </span>
          </div>
        </div>

        {/* Card: Preferências do Sistema */}
        <div className="conta-card full-width">
          <h3><i className="fas fa-user-cog"></i> Preferências do Sistema</h3>
          <div className="info-row">
            <span className="label"><i className="fas fa-adjust"></i> Tema:</span>
            <div className="theme-toggle-container">
              <span className={!isDark ? 'active-text' : ''}>Claro</span>
              <button className={`custom-switch ${isDark ? 'on' : ''}`} onClick={toggleTheme}>
                <div className="handle"></div>
              </button>
              <span className={isDark ? 'active-text' : ''}>Escuro</span>
            </div>
          </div>
          <div className="info-row">
            <span className="label"><i className="fas fa-bell"></i> Notificações por Email:</span>
            <label className="ios-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Conta;