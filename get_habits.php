<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

require 'config.php';

// Oturum kontrolü
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Oturum açmanız gerekiyor'], JSON_UNESCAPED_UNICODE);
    exit;
}

$user_id = $_SESSION['user_id'];

// Tüm alışkanlıkları al
$stmt = $conn->prepare("SELECT id, name, description, category, frequency, streak FROM habits WHERE user_id = ? ORDER BY created_at DESC");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$stmt->store_result();
$stmt->bind_result($habit_id, $name, $description, $category, $frequency, $streak);

$habits = [];
while ($stmt->fetch()) {
    $habits[] = [
        'id' => $habit_id,
        'name' => $name,
        'description' => $description,
        'category' => $category,
        'frequency' => $frequency,
        'streak' => $streak
    ];
}

echo json_encode([
    'success' => true,
    'habits' => $habits
], JSON_UNESCAPED_UNICODE);
?>
