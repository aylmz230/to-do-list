<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 0);

require 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'POST gerekli'], JSON_UNESCAPED_UNICODE);
    exit;
}

$fullname = trim($_POST['fullname'] ?? '');
$email = trim(strtolower($_POST['email'] ?? ''));
$password = $_POST['password'] ?? '';
$confirm_password = $_POST['confirm_password'] ?? '';

// ===== VALIDASYON =====
if (empty($fullname)) {
    echo json_encode(['success' => false, 'message' => 'Ad Soyad boş'], JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Geçerli E-posta girin'], JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($password) || strlen($password) < 6) {
    echo json_encode(['success' => false, 'message' => 'Şifre minimum 6 karakter olmalı'], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($password !== $confirm_password) {
    echo json_encode(['success' => false, 'message' => 'Şifreler uyuşmuyor'], JSON_UNESCAPED_UNICODE);
    exit;
}

// ===== EMAIL KONTROL (Prepared Statement) =====
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Bu email zaten kayıtlı'], JSON_UNESCAPED_UNICODE);
    exit;
}

// ===== ŞİFRE HASH'LE =====
$hash = password_hash($password, PASSWORD_BCRYPT);

// ===== KAYDET (Prepared Statement) =====
$stmt = $conn->prepare("INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $fullname, $email, $hash);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => '✅ Kayıt başarılı! Giriş yapabilirsiniz.'
    ], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode([
        'success' => false,
        'message' => '❌ Kayıt başarısız: ' . $conn->error
    ], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
?>
    echo json_encode(['success' => false, 'message' => 'Hata: ' . mysqli_error($conn)], JSON_UNESCAPED_UNICODE);
}

mysqli_close($conn);
?>
