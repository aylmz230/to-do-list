<?php
/**
 * ToDoList - Veritabanı Konfigürasyonu
 * Ayarlarınızı burada düzenleyin
 */

// ====== VERİTABANI AYARLARI ======
$db_host = 'localhost';      // MySQL Host
$db_user = 'root';           // MySQL Kullanıcı Adı
$db_pass = '';               // MySQL Şifresi (boş = şifre yok)
$db_name = 'todolist_db';    // Veritabanı Adı

// ====== CHARSET AYARI ======
$charset = 'utf8mb4';

// ====== BAĞLANTI ======
$conn = @new mysqli($db_host, $db_user, $db_pass, $db_name);

// Bağlantı Hatası Kontrolü
if ($conn->connect_error) {
    // JSON Formatında Hata Dön
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => false,
        'message' => 'Veritabanı bağlantısı başarısız: ' . $conn->connect_error,
        'error_details' => [
            'host' => $db_host,
            'user' => $db_user,
            'database' => $db_name
        ]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// UTF-8 Charset Ayarı
$conn->set_charset($charset);

// Error Reporting
error_reporting(E_ALL);
ini_set('display_errors', 0);  // Hataları gösterme (production için)
ini_set('log_errors', 1);

?>

