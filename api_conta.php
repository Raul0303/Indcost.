<?php
// Configurações de CORS para React na porta 3001
header("Access-Control-Allow-Origin: http://localhost:3001");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Responde imediatamente a requisições de "preflight" (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();
header('Content-Type: application/json');
require 'conexao.php';

if (!isset($_SESSION['gerente_logado_id'])) {
    echo json_encode(['erro' => 'Acesso negado. Faça login.']);
    exit;
}

$id_usuario_logado = $_SESSION['gerente_logado_id'];
$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo == 'GET') {
    $stmt = $pdo->prepare("SELECT nome, email, username, foto_url, cargo, setor, 'Ativo' AS status_func, data_nascimento, genero FROM gerentes WHERE id = ?");
    $stmt->execute([$id_usuario_logado]);
    $dados = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($dados) {
        $dados['telefone'] = $dados['telefone'] ?? '';
        echo json_encode($dados);
    } else {
        echo json_encode(['erro' => 'Usuário não encontrado.']);
    }
    
} elseif ($metodo == 'POST') {
    $dados = json_decode(file_get_contents('php://input'), true);
    
    try {
        $stmt = $pdo->prepare("UPDATE gerentes SET nome = ?, email = ?, foto_url = ?, data_nascimento = ?, genero = ? WHERE id = ?");
        $stmt->execute([
            $dados['nome'],
            $dados['email'],
            $dados['foto_url'],
            $dados['data_nascimento'],
            $dados['genero'],
            $id_usuario_logado
        ]);
        
        $_SESSION['gerente_logado_nome'] = $dados['nome'];
        $_SESSION['gerente_logado_foto'] = $dados['foto_url'];
        
        echo json_encode(['sucesso' => true, 'mensagem' => 'Perfil atualizado com sucesso!']);
    } catch (PDOException $e) {
        echo json_encode(['sucesso' => false, 'erro' => 'Erro ao salvar: ' . $e->getMessage()]);
    }
}
?>