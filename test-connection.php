<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "1. PSP başladı\n";

// Config yükleme testi
require 'config.php';
echo "2. Config yüklendi\n";

// Bağlantı testi
if ($conn) {
    echo "3. Bağlantı başarılı\n";
} else {
    echo "3. Bağlantı başarısız\n";
    exit;
}

// Simple query test
$result = mysqli_query($conn, "SELECT 1 as test");
if ($result) {
    echo "4. Query başarılı\n";
    $row = mysqli_fetch_assoc($result);
    echo "5. Sonuç: " . json_encode($row) . "\n";
} else {
    echo "4. Query hatası: " . mysqli_error($conn) . "\n";
}

echo "6. Test tamamlandı\n";

?>
