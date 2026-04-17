<?php
// 1. Configuração de CORS (Aceita 3000 ou 3001 conforme quem pedir)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin == "http://localhost:3000" || $origin == "http://localhost:3001") {
    header("Access-Control-Allow-Origin: $origin");
}

header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { exit; }

// 2. SESSION START deve vir ANTES de qualquer processamento
session_start();

require 'conexao.php';

$dados = json_decode(file_get_contents('php://input'), true);

if (!isset($dados['email']) || !isset($dados['password'])) {
    echo json_encode(['sucesso' => false, 'erro' => 'Dados incompletos.']);
    exit;
}

$email = $dados['email'];
$password = $dados['password'];

try {
    $stmt = $pdo->prepare("SELECT id, nome, password_hash, foto_url FROM gerentes WHERE email = ? LIMIT 1");
    $stmt->execute([$email]);
    $gerente = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($gerente && password_verify($password, $gerente['password_hash'])) {
        // Salva na sessão
        $_SESSION['gerente_logado_id'] = $gerente['id'];
        $_SESSION['gerente_logado_nome'] = $gerente['nome'];
        $_SESSION['gerente_logado_foto'] = $gerente['foto_url'];
        
        echo json_encode(['sucesso' => true]);
        exit;
    }
    
    echo json_encode(['sucesso' => false, 'msg' => 'Usuario ou senha invalidos']);

} catch (PDOException $e) {
    echo json_encode(['sucesso' => false, 'erro' => $e->getMessage()]);
}
?>