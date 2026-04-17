<?php
// 👇 O CRACHÁ VIP (CORS) - Tem que ser a primeira coisa do arquivo! 👇
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Se o navegador fizer uma checagem rápida de segurança (OPTIONS), o PHP já libera e para aqui
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ------------------------------------------------------------------

require 'conexao.php';

$acao = isset($_GET['acao']) ? $_GET['acao'] : '';

if ($acao == 'listar') {
    $stmt = $pdo->query("SELECT id, nome, foto_url FROM funcionarios");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    
} elseif ($acao == 'detalhes' && isset($_GET['id'])) {
    $id = (int)$_GET['id'];
    $stmt = $pdo->prepare("SELECT * FROM funcionarios WHERE id = ?");
    $stmt->execute([$id]);
    $funcionario = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($funcionario) {
        $salario = isset($funcionario['salario']) ? $funcionario['salario'] : 0;
        $encargos = isset($funcionario['encargos']) ? $funcionario['encargos'] : 0;
        
        $funcionario['custo_mensal'] = $salario + $encargos;
        
        $horas_mes = isset($funcionario['horas_mes']) ? $funcionario['horas_mes'] : 0;
        $horas_extras = isset($funcionario['horas_extras']) ? $funcionario['horas_extras'] : 0;
        $horasTrabalhadas = $horas_mes + $horas_extras;
        
        $funcionario['custo_hora'] = ($horasTrabalhadas > 0) ? ($funcionario['custo_mensal'] / $horasTrabalhadas) : 0;
        
        echo json_encode($funcionario);
    } else {
        echo json_encode(['erro' => 'Funcionário não encontrado']);
    }
} else {
    echo json_encode([]);
}
?>