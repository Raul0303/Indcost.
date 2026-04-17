<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
require 'conexao.php';

try {
    // Seleciona todas as colunas que você listou
    $query = "SELECT id, nome, foto_url, cargo, setor, status_func, salario, 
              data_admissao, telefone, email, horas_mes, horas_extras, 
              faltas, banco_horas, producao_mes, custo_peca, encargos, eficiencia 
              FROM funcionarios";
              
    $stmt = $pdo->prepare($query);
    $stmt->execute();
    $lista = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($lista);
} catch (PDOException $e) {
    echo json_encode(["erro" => $e->getMessage()]);
}
?>