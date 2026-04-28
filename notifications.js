// Notifications Management System
class NotificationManager {
    constructor() {
        this.notifications = [];
        this.loadNotifications();
        this.initEventListeners();
        this.updateStats();
        this.renderNotifications();
    }

    initEventListeners() {
        // Gün butonları
        document.querySelectorAll('.day-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                btn.classList.toggle('selected');
            });
        });

        // Tekrar sıklığı butonları
        document.querySelectorAll('.freq-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.freq-option').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            });
        });

        // Çıkış butonu
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }

        // Başlangıç tarihi - bugün olarak ayarla
        const startDateInput = document.getElementById('startDate');
        if (startDateInput && !startDateInput.value) {
            const today = new Date().toISOString().split('T')[0];
            startDateInput.value = today;
        }
    }

    saveNotification() {
        const title = document.getElementById('notifTitle').value.trim();
        const desc = document.getElementById('notifDesc').value.trim();
        const startTime = document.getElementById('startTime').value;
        const endTime = document.getElementById('endTime').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const enabled = document.getElementById('notifEnabled').checked;

        // Seçilen günleri al
        const selectedDays = Array.from(document.querySelectorAll('.day-button.selected'))
            .map(btn => btn.getAttribute('data-day'));

        // Seçilen sıklığı al
        const frequency = document.querySelector('.freq-option.selected').getAttribute('data-freq');

        // Validasyon
        if (!title) {
            this.showAlert('Lütfen bildirim başlığı girin', 'error');
            return;
        }

        if (selectedDays.length === 0) {
            this.showAlert('Lütfen en az bir gün seçin', 'error');
            return;
        }

        if (!startDate) {
            this.showAlert('Lütfen başlama tarihi seçin', 'error');
            return;
        }

        // Yeni bildirim objesi
        const notification = {
            id: Date.now(),
            title,
            description: desc,
            startTime,
            endTime,
            startDate,
            endDate,
            days: selectedDays,
            frequency,
            enabled,
            createdAt: new Date().toISOString()
        };

        this.notifications.push(notification);
        this.saveToLocalStorage();
        this.resetForm();
        this.renderNotifications();
        this.updateStats();
        this.showAlert('✅ Bildirim başarıyla kaydedildi!', 'success');
    }

    deleteNotification(id) {
        if (confirm('Bu bildirimi silmek istediğinize emin misiniz?')) {
            this.notifications = this.notifications.filter(n => n.id !== id);
            this.saveToLocalStorage();
            this.renderNotifications();
            this.updateStats();
            this.showAlert('✅ Bildirim silindi', 'success');
        }
    }

    toggleNotification(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification) {
            notification.enabled = !notification.enabled;
            this.saveToLocalStorage();
            this.renderNotifications();
            this.updateStats();
        }
    }

    resetForm() {
        document.getElementById('notifTitle').value = '';
        document.getElementById('notifDesc').value = '';
        document.getElementById('startTime').value = '08:00';
        document.getElementById('endTime').value = '22:00';
        document.getElementById('notifEnabled').checked = true;

        const today = new Date().toISOString().split('T')[0];
        document.getElementById('startDate').value = today;
        document.getElementById('endDate').value = '';

        // Tüm günleri seç
        document.querySelectorAll('.day-button').forEach((btn, idx) => {
            if (idx < 6) { // Pazartesi - Cumartesi
                btn.classList.add('selected');
            } else {
                btn.classList.remove('selected');
            }
        });

        // Günlük seç
        document.querySelectorAll('.freq-option').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.getAttribute('data-freq') === 'günlük') {
                btn.classList.add('selected');
            }
        });
    }

    renderNotifications() {
        const container = document.getElementById('notificationsList');

        if (this.notifications.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: #9ca3af; padding: 30px;">
                    Henüz bildirim oluşturulmamış. Başlayalım! 🚀
                </div>
            `;
            return;
        }

        container.innerHTML = this.notifications.map(notif => `
            <div class="notification-item" style="opacity: ${notif.enabled ? '1' : '0.6'};">
                <div class="notification-info">
                    <div class="notification-title">
                        ${notif.enabled ? '✅' : '⛔'} ${notif.title}
                    </div>
                    <div class="notification-details">
                        <div>📅 Tarih: ${this.formatDate(notif.startDate)}${notif.endDate ? ` - ${this.formatDate(notif.endDate)}` : ''}</div>
                        <div>⏰ Saat: ${notif.startTime} - ${notif.endTime}</div>
                        <div>📆 Günler: ${notif.days.join(', ')}</div>
                        <div>🔁 Tekrar: ${notif.frequency}</div>
                        ${notif.description ? `<div>📝 ${notif.description}</div>` : ''}
                    </div>
                </div>
                <div class="notification-actions">
                    <button class="btn-edit" onclick="notificationManager.toggleNotification(${notif.id})">
                        ${notif.enabled ? '⏸️ Pause' : '▶️ Çalıştır'}
                    </button>
                    <button class="btn-delete" onclick="notificationManager.deleteNotification(${notif.id})">
                        🗑️ Sil
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateStats() {
        const total = this.notifications.length;
        const active = this.notifications.filter(n => n.enabled).length;
        const tomorrow = this.getTomorrowNotifications();

        document.getElementById('totalNotifications').textContent = total;
        document.getElementById('activeNotifications').textContent = active;
        document.getElementById('tomorrowNotifications').textContent = tomorrow;
    }

    getTomorrowNotifications() {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayName = this.getDayName(tomorrow.getDay());

        return this.notifications.filter(notif => 
            notif.enabled && notif.days.includes(dayName)
        ).length;
    }

    showAlert(message, type) {
        const alertBox = document.getElementById('alertBox');
        alertBox.textContent = message;
        alertBox.className = `alert ${type}`;
        
        setTimeout(() => {
            alertBox.className = 'alert';
        }, 5000);
    }

    formatDate(dateString) {
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('tr-TR', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    getDayName(dayIndex) {
        const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
        return days[dayIndex];
    }

    testNotification() {
        const title = document.getElementById('notifTitle').value.trim();
        
        if (!title) {
            this.showAlert('Lütfen önce bildirim başlığı girin', 'error');
            return;
        }

        // Tarayıcı bildirim API'sini kontrol et
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                new Notification(title, {
                    body: 'Bu bir sınav bildirimidir.',
                    icon: '🔔'
                });
                this.showAlert('✅ Sınav bildirimi gönderildi!', 'success');
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        new Notification(title, {
                            body: 'Bu bir sınav bildirimidir.',
                            icon: '🔔'
                        });
                        this.showAlert('✅ Sınav bildirimi gönderildi!', 'success');
                    }
                });
            } else {
                this.showAlert('⚠️ Bildirim izni reddedilmiş. Lütfen tarayıcı ayarlarından izin verin.', 'error');
            }
        } else {
            // Fallback: alert kullan
            alert(`🔔 ${title}\n\nBu bir sınav bildirimidir.`);
            this.showAlert('✅ Sınav bildirimi gösterildi!', 'success');
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
    }

    loadNotifications() {
        const stored = localStorage.getItem('notifications');
        this.notifications = stored ? JSON.parse(stored) : [];
    }

    logout() {
        // API'ye çıkış isteği gönder
        fetch('logout.php', { method: 'POST' })
            .then(() => {
                window.location.href = 'login.html';
            })
            .catch(err => {
                console.error('Logout error:', err);
                window.location.href = 'login.html';
            });
    }
}

// Sayfa yüklendikten sonra başlat
let notificationManager;
document.addEventListener('DOMContentLoaded', () => {
    notificationManager = new NotificationManager();
});

// Global fonksiyonlar
function saveNotification() {
    notificationManager.saveNotification();
}

function testNotification() {
    notificationManager.testNotification();
}

function resetForm() {
    notificationManager.resetForm();
}

// Bildirim sistemi - belirli saatlerde bildirim gönderme
class NotificationScheduler {
    constructor() {
        this.checkNotifications();
        // Her 1 dakikada bir kontrol et
        setInterval(() => this.checkNotifications(), 60000);
    }

    checkNotifications() {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const dayName = this.getDayName(now.getDay());

        const stored = localStorage.getItem('notifications');
        const notifications = stored ? JSON.parse(stored) : [];

        notifications.forEach(notif => {
            if (!notif.enabled) return;

            // Tarih kontrolü
            if (notif.startDate && new Date(notif.startDate) > now) return;
            if (notif.endDate && new Date(notif.endDate) < now) return;

            // Gün kontrolü
            if (!notif.days.includes(dayName)) return;

            // Saat kontrolü
            const [startHour, startMin] = notif.startTime.split(':').map(Number);
            const [endHour, endMin] = notif.endTime.split(':').map(Number);

            const isTimeInRange = (currentHour > startHour || (currentHour === startHour && currentMinute >= startMin)) &&
                                 (currentHour < endHour || (currentHour === endHour && currentMinute <= endMin));

            if (isTimeInRange) {
                // Bildirimi gönder
                this.sendNotification(notif);
            }
        });
    }

    sendNotification(notif) {
        // Sadece tam saatlerde bildir (gün başında bir kez)
        const lastNotified = localStorage.getItem(`notified_${notif.id}`);
        const today = new Date().toISOString().split('T')[0];

        if (lastNotified !== today) {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification(notif.title, {
                    body: notif.description || 'Hatırlatma',
                    icon: '🔔',
                    tag: `notification_${notif.id}`
                });
            }
            localStorage.setItem(`notified_${notif.id}`, today);
        }
    }

    getDayName(dayIndex) {
        const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
        return days[dayIndex];
    }
}

// Bildirim scheduler'ı başlat
let scheduler;
if ('Notification' in window && Notification.permission === 'granted') {
    document.addEventListener('DOMContentLoaded', () => {
        scheduler = new NotificationScheduler();
    });
}
