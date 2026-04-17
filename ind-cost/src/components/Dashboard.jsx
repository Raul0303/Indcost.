import React, { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const AnimatedCounter = ({ target, isDecimal }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseFloat(target);
    if (start === end) return;

    let incrementTime = 20;
    let step = end / (200 / incrementTime); 

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {isDecimal 
        ? count.toFixed(1).replace('.', ',') 
        : Math.ceil(count).toLocaleString('pt-BR')}
    </span>
  );
};

export default function Dashboard({ isDark }) {
  const textColor = isDark ? '#FFFFFF' : '#A3AED0';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(163, 174, 208, 0.2)';


  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { 
        position: 'bottom', 
        labels: { color: textColor, usePointStyle: true, boxWidth: 8 } 
      } 
    },
    scales: {
      y: { grid: { color: gridColor, borderDash: [5, 5] }, ticks: { color: textColor }, beginAtZero: true },
      x: { grid: { display: false }, ticks: { color: textColor } }
    }
  };

  const costData = {
    labels: ['Linha A', 'Linha B', 'Linha C'],
    datasets: [
      { label: 'Mês Atual', data: [7800, 6000, 5000], backgroundColor: '#2B3674', borderRadius: 4 },
      { label: 'Mês Anterior', data: [7500, 6800, 4500], backgroundColor: '#E2E8F0', borderRadius: 4 }
    ]
  };

  const qualityData = {
    labels: ['Erro humano', 'Defeito de máquina', 'Material'],
    datasets: [{
      data: [50, 25, 25],
      backgroundColor: ['#0B1437', '#05CD99', '#707EAE'],
      borderWidth: 0,
    }]
  };

  const dailyData = {
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'],
    datasets: [{
      label: 'Unidades Produzidas',
      data: [600, 1500, 1800, 2100, 2050, 1200, 950],
      backgroundColor: ['#2B3674', '#4318FF', '#39B8FF', '#0A427D', '#111C44', '#707EAE', '#05CD99'],
      borderRadius: 4
    }]
  };

  const eficienciaLinhas = [
    { linha: 'Linha A', status: 'Operando', valor: '92%', producao: '8.200', cor: 'status-operando', icon: 'fa-arrow-up' },
    { linha: 'Linha B', status: 'Lenta', valor: '71%', producao: '5.400', cor: 'status-lenta', icon: 'fa-arrow-right' },
    { linha: 'Linha C', status: 'Parada', valor: '--', producao: '0', cor: 'status-parada', icon: 'fa-minus' },
  ];

  return (
    <main className="dashboard-main">
      {}
      <section className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Produção total do mês</span>
            <div className="metric-icon"><i className="fas fa-box"></i></div>
          </div>
          <div className="metric-value"><AnimatedCounter target="14787" /></div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Tempo médio por unidade</span>
            <div className="metric-icon"><i className="fas fa-stopwatch"></i></div>
          </div>
          <div className="metric-value">
            <AnimatedCounter target="0.0" isDecimal={true} /> <span className="unit-label">min</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Eficiência da linha</span>
            <div className="metric-icon"><i className="fas fa-bolt"></i></div>
          </div>
          <div className="metric-value success-text">+<AnimatedCounter target="87" />%</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Capacidade utilizada</span>
            <div className="metric-icon"><i className="fas fa-tachometer-alt"></i></div>
          </div>
          <div className="metric-value"><AnimatedCounter target="78" />%</div>
        </div>
      </section>

      {}
      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-title"><i className="fas fa-chart-bar"></i> Custos por setor</div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={costData} options={commonOptions} />
          </div>
        </div>

        <div className="panel">
          <div className="panel-title"><i className="fas fa-chart-pie"></i> Controle de qualidade</div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Doughnut data={qualityData} options={{ maintainAspectRatio: false, cutout: '75%', plugins: { legend: { position: 'bottom', labels: { color: textColor, usePointStyle: true } } } }} />
          </div>
        </div>

        <div className="panel">
          <div className="panel-title"><i className="fas fa-calendar-alt"></i> Produção Diária</div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={dailyData} options={commonOptions} />
          </div>
        </div>

        {/* TABELA DE EFICIÊNCIA (O CARD QUE ESTAVA BRANCO) */}
        <div className="panel">
          <div className="panel-title"><i className="fas fa-server"></i> Status de Eficiência</div>
          <div className="table-wrapper">
            <table className="efficiency-table">
              <thead>
                <tr>
                  <th>Linha</th>
                  <th>Status</th>
                  <th>Eficiência</th>
                  <th>Produção</th>
                </tr>
              </thead>
              <tbody>
                {eficienciaLinhas.map((item, index) => (
                  <tr key={index}>
                    <td className="line-name">{item.linha}</td>
                    <td>
                      <span className={`status-badge ${item.cor}`}>
                        <i className={`fas ${item.icon}`}></i> {item.status}
                      </span>
                    </td>
                    <td className="ef-val">{item.valor}</td>
                    <td className="prod-val">{item.producao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}