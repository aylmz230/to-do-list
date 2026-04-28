# 🚀 ToDoList - Kurulum Rehberi

## 📋 İçindekiler
1. [Hızlı Başlangıç](#hızlı-başlangıç)
2. [Adım Adım Kurulum](#adım-adım-kurulum)
3. [Siteye Giriş](#siteye-giriş)
4. [Sorun Giderme](#sorun-giderme)

---

## 🎯 Hızlı Başlangıç (2 Dakika)

### Adım 1: MySQL'i Başlat
**XAMPP varsa:**
- XAMPP Kontrol Panelini Aç
- **"MySQL"** başlat (yeşil olmalı)

**Wampserver varsa:**
- Wampserver Kontrol Panelini Aç
- **"MySQL"** başlat

### Adım 2: Setup Sayfasına Git

Terminal/PowerShell açın:
```powershell
cd "C:\Users\aylmz\Desktop\rar to do list"
php -S localhost:8000
```

Tarayıcıda aç:
```
http://localhost:8000/setup.php
```

✅ **Kurulum Otomatik Tamamlanacak!**

### Adım 3: Siteye Gir

```
📍 http://localhost:8000
📧 Email: test@test.com
🔑 Şifre: test1234
```

---

## 🔧 Adım Adım Kurulum

### Adım 1️⃣: MySQL Kurulumu

#### A) XAMPP ile (En Kolay)

1. **XAMPP İndir:**
   - https://www.apachefriends.org/download.html

2. **Kur ve Aç:**
   - XAMPP-Control Panel başlat

3. **MySQL Başlat:**
   - MySQL yanındaki "Start" tıkla
   - Durumu **"Running"** olmalı

#### B) Wampserver ile

1. **Wampserver İndir:**
   - http://www.wampserver.com/

2. **Kur ve Aç:**
   - Wampserver Kontrol Paneli başlat

3. **MySQL Başlat:**
   - MySQL yanındaki simgesine tıkla
   - Başlayana kadar bekle (yeşil olmalı)

#### C) Manuel MySQL (İleri Kullanıcılar)

```powershell
# MySQL'i servise kaydet (admin olarak çalıştır)
mysql --install
# Servisi başlat
net start MySQL
```

---

### Adım 2️⃣: Veritabanını Kur

1. **Terminal/PowerShell Aç** (Admin olarak)

2. **Proje Klasörüne Git:**
```powershell
cd "C:\Users\aylmz\Desktop\rar to do list"
```

3. **PHP Sunucuyu Başlat:**
```powershell
php -S localhost:8000
```

```
Output:
[Mon Apr 28 10:00:00 2026] PHP 8.0.0 Development Server started...
Listening on http://localhost:8000
```

4. **Tarayıcıda Setup'ı Çalıştır:**
   - Adresi kopyala: `http://localhost:8000/setup.php`
   - Tarayıcıya yapıştır (Enter)
   - **Otomatik olarak veritabanı oluşturulacak** ✅

---

### Adım 3️⃣: Giriş Yap

Setup başarılı olduğunda ekranda:

```
✅ Kurulum Tamamlandı!

📝 Hesap Bilgileri
- Email: test@test.com
- Şifre: test1234
```

Göreceksin. Bu bilgilerle giriş yap.

---

## 🌐 Siteye Giriş

### URL Yapısı

```
http://localhost:8000/              ← Ana Sayfa
http://localhost:8000/register.html ← Kayıt Ol
http://localhost:8000/login.html    ← Giriş Yap
http://localhost:8000/todolist/     ← Uygulamaya Giriş
```

### İlk Kez Kullanıcı

1. **Tarayıcıda Aç:**
   ```
   http://localhost:8000
   ```

2. **"Kayıt Ol"** tıkla veya "Ücretsiz Başla"

3. **Bilgileri Doldur:**
   - Ad Soyad
   - E-posta
   - Şifre (min. 6 karakter)
   - Şifre Tekrar

4. **"Kayıt Ol"** tıkla

5. **"Giriş Yap"** sayfasına yönlendirileceksin

6. **Email ve şifre ile giriş yap**

---

## ✅ Test Hesabı (Hazır)

Setup'ı çalıştırdıktan sonra otomatik olarak oluşturulan hesap:

```
📧 Email:  test@test.com
🔑 Şifre:  test1234
```

Bu hesapla hemen giriş yapabilirsin.

---

## 📍 Temel Adresler

| Sayfa | URL |
|-------|-----|
| **Ana Sayfa** | `http://localhost:8000/` |
| **Kayıt Ol** | `http://localhost:8000/register.html` |
| **Giriş Yap** | `http://localhost:8000/login.html` |
| **Panelim** | `http://localhost:8000/todolist/dashboard.html` |
| **Görevlerim** | `http://localhost:8000/todolist/todos.html` |
| **Alışkanlıklarım** | `http://localhost:8000/todolist/habits.html` |
| **Bildirimler** | `http://localhost:8000/todolist/notifications.html` |
| **Setup** | `http://localhost:8000/setup.php` |

---

## 🔍 Sorun Giderme

### ❌ "MySQL Servisi Çalışmıyor"

**Çözüm:**

1. **XAMPP varsa:**
   - XAMPP Kontrol Panelini aç
   - MySQL "Start" tuşuna tıkla
   - Yeşil olmasını bekle

2. **Wampserver varsa:**
   - Wampserver başlat
   - Sistem tepsisinde Wampserver simgesine tıkla
   - MySQL'in durumunu kontrol et (yeşil olmalı)

3. **Manuel MySQL:**
   ```powershell
   # Admin olarak çalıştır
   net start MySQL
   ```

---

### ❌ "Sayfa bulunamadı (404)"

**Çözüm:**

1. PHP sunucunun çalıştığını kontrol et
2. Terminal'de:
   ```powershell
   cd "C:\Users\aylmz\Desktop\rar to do list"
   php -S localhost:8000
   ```

3. Sunucu açılmadıysa yeniden dene

---

### ❌ "Bağlantı reddedildi"

**Çözüm:**

1. **Port 8000 kullanılıyor mu?**
   ```powershell
   # Başka port kullan:
   php -S localhost:8001
   ```

2. **Güvenlik duvarı engelleme yapıyor mu?**
   - Windows Güvenlik Duvarı ayarlarını kontrol et
   - PHP'ye izin ver

---

### ❌ "Veritabanı bağlantısı başarısız"

**Çözüm:**

1. MySQL çalışıyor mu? Kontrol et:
   ```powershell
   mysql -u root
   ```

2. `config.php` dosyasını kontrol et:
   ```php
   $db_host = 'localhost';    // ✅ localhost
   $db_user = 'root';         // ✅ root
   $db_pass = '';             // ✅ boş şifre
   $db_name = 'todolist_db';  // ✅ doğru isim
   ```

3. Setup'ı tekrar çalıştır:
   ```
   http://localhost:8000/setup.php
   ```

---

### ❌ "Kayıt ol çalışmıyor"

**Çözüm:**

1. **Browser Console'u Aç:** F12 → Console
2. **Hataları gör ve note et**
3. **Veritabanı bağlı mı kontrol et:**
   ```
   http://localhost:8000/check-db.php
   ```

---

## 🎯 Test Kontrolü Listesi

Kurulum sırasında bu adımları kontrol et:

- [ ] MySQL servisi çalışıyor
- [ ] PHP sunucu başlatıldı (localhost:8000)
- [ ] Setup.php sayfası açıldı ve yeşil ✅ gösteriyor
- [ ] Veritabanı oluşturuldu (todolist_db)
- [ ] Tablolar oluşturuldu (users, todos, habits, notifications)
- [ ] Test kullanıcısı oluşturuldu (test@test.com)
- [ ] Giriş sayfası açılabiliyor
- [ ] Test hesabı ile giriş yapabiliyorum
- [ ] Dashboard sayfası açılabiliyor

---

## 📞 Hızlı Kontrol Komutları

```powershell
# 1. MySQL bağlı mı?
mysql -u root

# 2. Veritabanı var mı?
mysql -u root -e "SHOW DATABASES;"

# 3. Tablolar var mı?
mysql -u root todolist_db -e "SHOW TABLES;"

# 4. Kullanıcılar var mı?
mysql -u root todolist_db -e "SELECT * FROM users;"

# 5. PHP sunucuyu başlat
php -S localhost:8000

# 6. Setup'ı çalıştır
start http://localhost:8000/setup.php
```

---

## 🆘 Hala Sorun Yaşıyorsanız

1. **Setup.php**'yi tekrar çalıştır:
   ```
   http://localhost:8000/setup.php
   ```

2. **Browser konsolunu kontrol et (F12)**

3. **config.php ayarlarını verify et:**
   ```php
   // Bu dosya açılabiliyor mu?
   c:\Users\aylmz\Desktop\rar to do list\config.php
   
   // İçinde bu satırlar var mı?
   $db_host = 'localhost';
   $db_user = 'root';
   $db_pass = '';
   $db_name = 'todolist_db';
   ```

4. **MySQL'de el ile kontrol:**
   ```sql
   mysql -u root
   USE todolist_db;
   SHOW TABLES;
   SELECT * FROM users;
   ```

---

## ✨ Kurulum Başarılı İşaretleri

```
✅ Setup.php sayfası açıldı
✅ Yeşil başarı mesajları gösterildi
✅ MySQL bağlandı
✅ Veritabanı oluşturuldu
✅ Tablolar oluşturuldu
✅ Test kullanıcısı oluşturuldu
✅ Giriş sayfası açıldı
✅ Test hesabı ile giriş yaptım
✅ Dashboard'a ulaştım
```

Tüm adımlar başarılı ise kurulum tamam! 🎉

---

## 📝 Özet

**3 Adımda Başlayın:**

1. **MySQL Başlat** (XAMPP/Wampserver)
2. **Setup'ı Çalıştır** (`http://localhost:8000/setup.php`)
3. **Siteye Gir** (`http://localhost:8000`)

**Test Hesabı:**
- 📧 test@test.com
- 🔑 test1234

Sorun olursa bu rehberi adım adım izle! 🚀
