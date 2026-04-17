import React from 'react';
import './EficienciaTable.css';

const EficienciaTable = () => {
 
  const dadosEficiencia = [
    { linha: 'Linha A', status: 'Operando', eficiencia: 92, producao: '8.200' },
    { linha: 'Linha B', status: 'Lenta', eficiencia: 71, producao: '5.400' },
    { linha: 'Linha C', status: 'Parada', eficiencia: 0, producao: '0' },
  ];


  const getStatusClass = (status) => {
    switch (status) {
      case 'Operando': return 'status-operando';
      case 'Lenta': return 'status-lenta';
      case 'Parada': return 'status-parada';
      default: return '';
    }
  };

  return (
    <div className="eficiencia-table-container">
      <div className="card-header">
        <i className="fas fa-server"></i>
        <h3>Status de Eficiência</h3>
      </div>
      
      <table className="eficiencia-table">
        <thead>
          <tr>
            <th>Linha</th>
            <th>Status</th>
            <th>Eficiência</th>
            <th>Produção</th>
          </tr>
        </thead>
        <tbody>
          {dadosEficiencia.map((item, index) => (
            <tr key={index}>
              <td>{item.linha}</td>
              <td>
                <span className={`status-badge ${getStatusClass(item.status)}`}>
                  {item.status === 'Operando' && <i className="fas fa-arrow-up"></i>}
                  {item.status === 'Lenta' && <i className="fas fa-arrow-right"></i>}
                  {item.status === 'Parada' && <i className="fas fa-minus"></i>}
                  {item.status}
                </span>
              </td>
              <td className="eficiencia-value">{item.eficiencia > 0 ? `${item.eficiencia}%` : '—'}</td>
              <td>{item.producao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EficienciaTable;