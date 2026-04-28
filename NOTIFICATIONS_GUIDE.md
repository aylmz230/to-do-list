# 🔔 Bildirim Sistemi Rehberi

## Genel Bakış

ToDoList uygulamasının bildirim sistemi, görevleriniz ve alışkanlıklarınız hakkında özel zamanlar ve günlerde size hatırlatma göndermesini sağlar.

---

## 📋 İçindekiler

1. [Temel Özellikler](#temel-özellikler)
2. [Bildirim Oluşturma](#bildirim-oluşturma)
3. [Ayarlar ve Seçenekler](#ayarlar-ve-seçenekler)
4. [Örnek Senaryolar](#örnek-senaryolar)
5. [İstatistikler](#istatistikler)
6. [Sıkça Sorulan Sorular](#sıkça-sorulan-sorular)

---

## Temel Özellikler

### ✨ Ana Özellikler

- **Belirli Saatler:** Bildirimleri belirli saat aralıklarında alın
- **Belirli Günler:** Hafta içi, hafta sonu veya özel günlerde bildirimleri ayarlayın
- **Tekrar Seçeneği:** Günlük, haftalık veya aylık olarak tekrarlayabilir
- **Tarih Aralığı:** Belirli bir tarih aralığında etkin olacak bildirimler oluşturun
- **Açık/Kapalı:** Bildirimleri geçici olarak duraklatabilir veya silebilirsiniz
- **Tarayıcı Bildirimleri:** Sistemin gönderdiği native bildirimler

---

## Bildirim Oluşturma

### Adım 1: Sayfayı Açın

Panelinizden **"🔔 Bildirimler"** sekmesine tıklayın veya doğrudan `notifications.html` adresine gidin.

### Adım 2: Bildirim Bilgilerini Girin

```
📝 Bildirim Başlığı: Sabah Sporu Alarm
📄 Açıklama: Her sabah saat 8'de spor yap
```

### Adım 3: Saatleri Ayarlayın

```
⏰ Başlama Saati: 08:00
⏰ Bitiş Saati: 22:00
```

Bu, bildirimleri saat 08:00 ile 22:00 arasında gönderecek.

### Adım 4: Tarihleri Belirleyin

```
📅 Başlama Tarihi: 2024-04-28 (bugün)
📅 Bitiş Tarihi: 2024-12-31 (isteğe bağlı)
```

### Adım 5: Günleri Seçin

Bildirimlerin hangi günlerde gönderileceğini seçin:
- **Pzt** - Pazartesi
- **Sal** - Salı
- **Çar** - Çarşamba
- **Per** - Perşembe
- **Cum** - Cuma
- **Cmt** - Cumartesi
- **Paz** - Pazar

### Adım 6: Tekrar Sıklığını Seçin

Tekrar sıklığınızı belirleyin:
- 📅 **Günlük** - Her gün aynı saatte
- 📊 **Haftalık** - Her hafta aynı gün aynı saatte
- 📈 **Aylık** - Her ay aynı gün aynı saatte

### Adım 7: Bildirimi Kaydedin

**"💾 Bildirimi Kaydet"** butonuna tıklayın.

---

## Ayarlar ve Seçenekler

### Toggle Bildirim (Etkin/Devre Dışı)

```
[✓] Bu bildirimi etkinleştir
```

Bu seçenek, bildirimi silmeden geçici olarak devre dışı bırakmanıza olanak tanır.

### Test Bildirimi

**"🔔 Sınavını Yap"** butonuyla bildirimlerin çalışıp çalışmadığını test edin. 

> **Not:** Tarayıcınızda bildirim izni almış olması gerekir.

### Sıfırla

**"🔄 Sıfırla"** butonuyla formu varsayılan değerlere döndürün.

---

## Örnek Senaryolar

### Senaryo 1: Sabah Sporu Hatırlatması

```
📝 Başlık: Sabah Sporu Yapma Zamanı
⏰ Saat: 08:00 - 09:00
📆 Günler: Pazartesi - Cumartesi (haftaiçi)
🔁 Tekrar: Günlük
📅 Tarih: 28 Nisan 2024 - 31 Aralık 2024
```

**Sonuç:** Pazartesi - Cumartesi günleri sabah 08:00'da bildirim alırsınız.

---

### Senaryo 2: Su İçme Hatırlatması

```
📝 Başlık: 2 Litre Su İç ☕
⏰ Saat: 09:00 - 17:00 (çalışma saatleri)
📆 Günler: Tüm günler (7 gün)
🔁 Tekrar: Günlük
📅 Tarih: 28 Nisan 2024 - 31 Aralık 2024
```

**Sonuç:** Her gün çalışma saatlerinde bildirim alırsınız.

---

### Senaryo 3: Haftalık Muhasebe Toplantısı

```
📝 Başlık: Cuma Muhasebe Toplantısı
⏰ Saat: 14:00 - 15:00
📆 Günler: Cuma
🔁 Tekrar: Haftalık
📅 Tarih: 28 Nisan 2024 - (boş - devam ediyor)
```

**Sonuç:** Her cuma saat 14:00'da toplandığını hatırlatır.

---

### Senaryo 4: Proje Teslimi Hatırlatması

```
📝 Başlık: Proje Teslimi Süresi İçinde
⏰ Saat: 10:00 - 18:00
📆 Günler: Pazartesi, Salı, Çarşamba
🔁 Tekrar: Günlük
📅 Tarih: 28 Nisan 2024 - 30 Mayıs 2024
```

**Sonuç:** 28 Nisan - 30 Mayıs arasında pazartesi/salı/çarşamba günleri bildirim alırsınız.

---

### Senaryo 5: Kitap Okuma Alışkanlığı

```
📝 Başlık: Günlük Kitap Okuma Saati 📚
📄 Açıklama: En az 20 sayfa oku
⏰ Saat: 20:00 - 22:00 (akşam)
📆 Günler: Tüm Günler
🔁 Tekrar: Günlük
📅 Tarih: 28 Nisan 2024 - (boş)
```

**Sonuç:** Her gün akşam 20:00'de kitap okumaya çağrılırsınız.

---

## İstatistikler

Bildirimler sayfasının üst kısmında üç istatistik görülür:

- **📊 Toplam Bildirim:** Oluşturduğunuz tüm bildirimler
- **✅ Aktif Bildirim:** Şu anda etkin olan bildirimler
- **📅 Yarın Bildirimleri:** Yarın gönderilecek bildirim sayısı

---

## Aktif Bildirimlerim

### Bildirim Listesi

Oluşturulan tüm bildirimler burada listelenir:

```
✅ Sabah Sporu Alarm
   📅 Tarih: 28 Nisan 2024 -
   ⏰ Saat: 08:00 - 22:00
   📆 Günler: Pazartesi, Salı, Çarşamba, Perşembe, Cuma, Cumartesi
   🔁 Tekrar: günlük
   
   [⏸️ Pause] [🗑️ Sil]
```

### Bildirim İşlemleri

- **⏸️ Pause / ▶️ Çalıştır:** Bildirimi geçici olarak etkinleştir/devre dışı bırak
- **🗑️ Sil:** Bildirimi tamamen sil

---

## Sıkça Sorulan Sorular

### S: Bildirim almıyor neden?

**C:** Olası sebepler:
1. Tarayıcıda bildirim izni verilmemiş
2. Bildirim devre dışı bırakılmış (⛔ simgesi)
3. Tarih aralığı geçmiş veya henüz başlamamış
4. Günü ya da saati yanlış seçilmiş

**Çözüm:** 
- Tarayıcı ayarlarından bildirim izni verin
- Bildirimi sınavını yapın (🔔 Sınavını Yap)
- Tarihleri ve saatleri kontrol edin

---

### S: Bildirim saati kesin mi?

**C:** Bildirim sistemi dakika başına kontrol yapar. Sistem şu saatlerde kontrol eder:
- 08:00:00 - 08:00:59 arasında
- 09:00:00 - 09:00:59 arasında
- vs.

Kesin saat garantisi veremiyoruz ama 1 dakika tolerans vardır.

---

### S: Bitiş tarihi boş bırakırsa ne olur?

**C:** Boş bırakırsanız, bildirim sonsuz olarak devam eder.

**Örnek:** 1 Aralık 2024'ten başlayıp bitiş tarihi boş ise, bildirimleri manuel olarak sil/devre dışı bırakana kadar devam eder.

---

### S: Birden fazla bildirim oluşturabilirim mi?

**C:** Evet! Sınırsız sayıda bildirim oluşturabilirsiniz.

**Örnek:** 
- Sabah Sporu (08:00)
- Su İçme Hatırlatması (10:00, 14:00, 17:00)
- Cuma Toplantısı (14:00)

---

### S: Bildirimler nerede saklanıyor?

**C:** Bildirimler tarayıcının `localStorage`'da saklanır. Bu, her sayfayı yenilediğinizde veriler korunur, ancak tarayıcı verilerini temizlerseniz silinir.

---

### S: Mobil cihazlarda da çalışır mı?

**C:** Evet, mobil tarayıcılarda da çalışır ama cihazın kilit ekranında kalması durumunda bildirim görmeyebilirsiniz. Tarayıcı arka planda çalışmayı desteklemesi gerekir.

---

## 💡 İpuçları ve Püf Noktaları

### ✅ En İyi Uygulamalar

1. **Açık Başlıklar:** Başlıkları net ve açık yazın
   - ❌ Kötü: "Hatırlatma"
   - ✅ İyi: "Sabah Sporu Yapma Zamanı"

2. **Açıklama Ekleyin:** Ne yapmanız gerektiğini belirtin
   - ✅ "En az 20 sayfa kitap oku"
   - ✅ "8 bardak su iç"

3. **Makul Saat Aralığı:** Gece saatleri için geniş aralık
   - ✅ Sabah: 08:00 - 12:00
   - ✅ Gece: 20:00 - 23:00

4. **Test Edin:** Yeni bildirim oluşturduğunuzda test edebilirsiniz
   - "🔔 Sınavını Yap" butonunu kullanın

5. **Tercihleri Kaydedin:** Ayarlarınızı not edin

---

## 📱 Tarayıcı Bildirimleri

### Tarayıcı İzni Nasıl Verilir?

Bildirim almak için tarayıcıda izin vermeniz gerekir:

1. **Chrome/Edge:** 
   - 🔔 simgesine tıklayın → "İzin ver" seçin

2. **Firefox:**
   - Adres çubuğunda 🔔 simgesi → "İzin ver" seçin

3. **Safari:**
   - Sistem Tercihleri → Bildirimler → Tarayıcı

---

## 🔧 Sorun Giderme

### Bildirim Çalışmıyor

1. **Tarayıcı İzni Kontrol Edin:**
   ```
   Chrome: Ayarlar → Gizlilik → Bildirimler
   Firefox: Tercihler → Gizlilik → İzinler
   ```

2. **localStorage Temizleyin:**
   ```
   F12 → Console →
   localStorage.clear()
   ```

3. **Bildirimi Test Edin:**
   - "🔔 Sınavını Yap" butonuna tıklayın

4. **Saatleri Kontrol Edin:**
   - Başlama Saati < Bitiş Saati
   - Tarihler geçerli mi?

---

## 📞 Destek

Sorularınız varsa lütfen:
- Dashboard'daki istatistikleri kontrol edin
- Bildirim ayarlarını gözden geçirin
- Tarayıcı konsolunda hata olup olmadığını kontrol edin (F12)

---

## 📝 Sürüm Bilgisi

- **Bildirim Sistemi v1.0**
- **Son Güncelleme:** 28 Nisan 2024
- **Desteklenen Tarayıcılar:** Chrome, Firefox, Edge, Safari

---

**Bildirimlerle daha verimli olun! 🎯**
