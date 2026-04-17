<?php
session_start();
header('Content-Type: application/json');
require 'conexao.php'; // Puxa a conexão com o banco

// Verifica se o gerente tá logado mesmo
if (!isset($_SESSION['gerente_logado_id'])) {
    echo json_encode(['erro' => 'Acesso negado.']);
    exit;
}

// Só aceita envio via POST
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $dados = json_decode(file_get_contents('php://input'), true);
    
    if (isset($dados['nova_senha']) && !empty($dados['nova_senha'])) {
        $novaSenha = $dados['nova_senha'];
        
        // A MÁGICA DA SEGURANÇA: Criptografando a nova senha!
        $hash = password_hash($novaSenha, PASSWORD_DEFAULT);
        $id_usuario = $_SESSION['gerente_logado_id'];

        try {
            $stmt = $pdo->prepare("UPDATE gerentes SET password_hash = ? WHERE id = ?");
            $stmt->execute([$hash, $id_usuario]);
            
            echo json_encode(['sucesso' => true]);
        } catch (PDOException $e) {
            echo json_encode(['sucesso' => false, 'erro' => 'Erro no banco de dados: ' . $e->getMessage()]);
        }
    } else {
        echo json_encode(['sucesso' => false, 'erro' => 'Senha não fornecida.']);
    }
}
?>