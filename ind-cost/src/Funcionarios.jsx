import React, { useState, useEffect } from 'react';
import './Funcionarios.css'; 

function Funcionarios({ isDark }) {
  const [listaFuncionarios, setListaFuncionarios] = useState([]);
  const [funcSelecionado, setFuncSelecionado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    carregarListaFuncionarios();
  }, []);

  const carregarListaFuncionarios = async () => {
    try {
      const response = await fetch('http://localhost/indcost/api_funcionarios.php?acao=listar');
      const data = await response.json();
      setListaFuncionarios(data);

      if (data.length > 0) {
        carregarDetalhesFuncionario(data[0].id);
      } else {
        setCarregando(false);
      }
    } catch (error) {
      console.error("Erro ao conectar com a API:", error);
      setCarregando(false);
    }
  };

  const carregarDetalhesFuncionario = async (id) => {
    try {
      setCarregando(true);
      const response = await fetch(`http://localhost/indcost/api_funcionarios.php?acao=detalhes&id=${id}`);
      const data = await response.json();
      
      if(data.erro) {
        alert(data.erro);
      } else {
        setFuncSelecionado(data);
      }
    } catch (error) {
      console.error("Erro ao carregar detalhes:", error);
    } finally {
      setCarregando(false);
    }
  };

  // Funções de formatação e cálculo
  const formatCurrency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);
  
  const calcularCustoEmpresa = (salario, encargos) => parseFloat(salario || 0) + parseFloat(encargos || 0);
  
  const calcularCustoPorHora = (salario, encargos, horas) => {
    const total = calcularCustoEmpresa(salario, encargos);
    const h = parseInt(horas) || 160;
    return total / h;
  };

  const funcionariosFiltrados = listaFuncionarios.filter(f => 
    f.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (carregando && !funcSelecionado) {
    return <div className="loading-screen"><h2>Carregando dados...</h2></div>;
  }

  return (
    <div className={`funcionarios-page ${isDark ? 'dark-mode' : ''}`}>
      
      {/* PAINEL ESQUERDO (LISTA) */}
      <aside className="panel-left">
        <div className="panel-header">
          <span>FUNCIONÁRIOS</span>
          <span className="total-badge">Total: {listaFuncionarios.length}</span>
        </div>
        
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text" 
            placeholder="Pesquisar..." 
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="employee-list">
          {funcionariosFiltrados.map(func => (
            <div 
              key={func.id} 
              className={`employee-item ${funcSelecionado?.id === func.id ? 'active' : ''}`}
              onClick={() => carregarDetalhesFuncionario(func.id)}
            >
              <img src={func.foto_url} alt="" className="avatar-sm" />
              <span>{func.nome}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* PAINEL DIREITO (DETALHES) */}
      <main className="panel-right">
        {funcSelecionado && (
          <>
            <section className="employee-detail-header">
              <div className="employee-main-info">
                <img src={funcSelecionado.foto_url} alt={funcSelecionado.nome} className="avatar-lg" />
                <div className="info-text">
                  <span className={`badge-status ${
      funcSelecionado.status_func?.toLowerCase() === 'ativo' ? 'status-active' : 
      funcSelecionado.status_func?.toLowerCase() === 'afastado' ? 'status-away' : ''
    }`}></span>
                  <h1>{funcSelecionado.nome}</h1>
                  <span className={`badge-status ${funcSelecionado.status_func?.toLowerCase() === 'ativo' ? 'status-active' : 'status-away'}`}>
                    {funcSelecionado.status_func || 'Ativo'}
                  </span>
                </div>
              </div>
              
              <div className="efficiency-badge" 
                   style={{ 
                     background: `conic-gradient(#05CD99 ${funcSelecionado.eficiencia || 0}%, #E0E5F2 0)`,
                     borderRadius: '50%',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     width: '100px',
                     height: '100px'
                   }}>
                <div className="chart-inner" style={{ 
                  width: '80%', height: '80%', background: 'white', 
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 'bold', color: '#2B3674' 
                }}>
                  {funcSelecionado.eficiencia || 0}%
                </div>
              </div>
            </section>

            <div className="actions-container">
                <button className="btn-action">Efetivar Ganhos</button>
                <button className="btn-action">Transferir Setor</button>
                <button className="btn-action btn-danger">Demitir</button>
            </div>

            <div className="details-grid">
              {/* Card 1: Dados Pessoais */}
              <div className="detail-card">
                <div className="card-title"><i className="fas fa-id-card"></i> Dados Pessoais</div>
                <div className="data-row"><span className="label">Cargo:</span> <span className="value">{funcSelecionado.cargo}</span></div>
                <div className="data-row"><span className="label">Salário Base:</span> <span className="value">{formatCurrency(funcSelecionado.salario)}</span></div>
                <div className="data-row"><span className="label">Admissão:</span> <span className="value">{new Date(funcSelecionado.data_admissao).toLocaleDateString('pt-BR')}</span></div>
                <div className="data-row"><span className="label">Telefone:</span> <span className="value">{funcSelecionado.telefone}</span></div>
                <div className="data-row"><span className="label">E-mail:</span> <span className="value">{funcSelecionado.email}</span></div>
              </div>

              {/* Card 2: Controle de Horas (DINÂMICO) */}
              <div className="detail-card">
                <div className="card-title"><i className="fas fa-clock"></i> Controle de Horas</div>
                <div className="data-row"><span className="label">Horas no Mês:</span> <span className="value">{funcSelecionado.horas_mes}H</span></div>
                <div className="data-row"><span className="label">Horas Extras:</span> <span className="value">{funcSelecionado.horas_extras}H</span></div>
                <div className="data-row"><span className="label">Faltas:</span> <span className="value">{funcSelecionado.faltas}</span></div>
                <div className="data-row">
                  <span className="label">Banco de Horas:</span> 
                  <span className="value" style={{color: funcSelecionado.banco_horas >= 0 ? '#05CD99' : '#EE5D50'}}>
                    {funcSelecionado.banco_horas >= 0 ? '+' : ''}{funcSelecionado.banco_horas}H
                  </span>
                </div>
              </div>

              {/* Card 3: Desempenho (DINÂMICO) */}
              <div className="detail-card">
                <div className="card-title"><i className="fas fa-chart-line"></i> Desempenho</div>
                <div className="prod-info" style={{marginBottom: '15px'}}>
                    <span className="label">Produção Mensal:</span>
                    <h2 style={{fontSize: '1.8rem', color: '#2B3674'}}>
                      {parseInt(funcSelecionado.producao_mes).toLocaleString('pt-BR')} 
                      <small style={{fontSize: '0.8rem', color: '#A3AED0', marginLeft: '5px'}}>peças</small>
                    </h2>
                </div>
                <div className="bar-chart" style={{display: 'flex', alignItems: 'flex-end', gap: '8px', height: '60px'}}>
                    <div style={{flex: 1, background: '#E0E5F2', height: '40%', borderRadius: '4px'}}></div>
                    <div style={{flex: 1, background: '#E0E5F2', height: '70%', borderRadius: '4px'}}></div>
                    <div style={{flex: 1, background: '#4318FF', height: '100%', borderRadius: '4px'}}></div>
                    <div style={{flex: 1, background: '#E0E5F2', height: '60%', borderRadius: '4px'}}></div>
                </div>
              </div>

              {/* Card 4: Custos (CALCULADO) */}
              <div className="detail-card">
                <div className="card-title"><i className="fas fa-dollar-sign"></i> Análise de Custos</div>
                <div className="data-row">
                  <span className="label">Custo Empresa:</span> 
                  <span className="value" style={{fontWeight: 'bold'}}>
                    {formatCurrency(calcularCustoEmpresa(funcSelecionado.salario, funcSelecionado.encargos))}
                  </span>
                </div>
                <div className="data-row">
                  <span className="label">Custo p/ Hora:</span> 
                  <span className="value">
                    {formatCurrency(calcularCustoPorHora(funcSelecionado.salario, funcSelecionado.encargos, funcSelecionado.horas_mes))}
                  </span>
                </div>
                <div className="data-row" style={{marginTop: '10px', borderTop: '1px solid #E0E5F2', paddingTop: '10px'}}>
                    <span className="label" style={{fontWeight: 'bold'}}>ROI Estimado:</span>
                    <span className="value" style={{color: '#05CD99', fontWeight: 'bold'}}>
                      {funcSelecionado.eficiencia > 0 ? `+${(funcSelecionado.eficiencia * 0.14).toFixed(1)}%` : '0%'}
                    </span>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Funcionarios;