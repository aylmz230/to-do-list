// Dashboard başlatıldığında kontrol et
document.addEventListener('DOMContentLoaded', function() {
    // Session kontrolü - burada normalde backend tarafından yapılır
    // Şimdilik demo için localStorage kullanalım
    
    fetchUserInfo();
    setupLogout();
});

// Kullanıcı bilgilerini al
function fetchUserInfo() {
    // Gerçek uygulamada bu bilgi session/token'dan gelecek
    // Şimdilik demo için localStorage kullanalım
    const userName = localStorage.getItem('user_name') || 'Kullanıcı';
    document.getElementById('userName').textContent = userName;
    
    // Görevleri yükle (backend'den gelecek)
    loadTodos();
}

// Çıkış yap
function setupLogout() {
    const logoutButtons = document.querySelectorAll('#logoutBtn, #logoutBtnSidebar');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    });
}

function logout() {
    // Session'ı temizle
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    
    // Logout PHP dosyasını çağır
    fetch('logout.php', {
        method: 'POST'
    })
    .then(() => {
        window.location.href = 'login.html';
    })
    .catch(() => {
        window.location.href = 'login.html';
    });
}

// Görevleri yükle
function loadTodos() {
    // Gerçek uygulamada backend'den gelecek
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    const todoList = document.getElementById('todoList');
    
    if (todos.length === 0) {
        todoList.innerHTML = '<li class="empty-state">Henüz görev eklenmemiş. Başlamaya hazır mısın? 🚀</li>';
        updateStats();
        return;
    }
    
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox" class="task-check" ${todo.completed ? 'checked' : ''} 
                       onchange="toggleTodo(${index})">
                <span>${todo.title}</span>
            </div>
            <button class="btn-delete" onclick="deleteTodo(${index})">Sil</button>
        `;
        todoList.appendChild(li);
    });
    
    updateStats();
}

// Yeni görev ekle
function addTodo() {
    const input = document.getElementById('todoInput');
    const title = input.value.trim();
    
    if (title === '') {
        alert('Lütfen görev başlığı giriniz!');
        return;
    }
    
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push({
        id: Date.now(),
        title: title,
        completed: false,
        createdAt: new Date().toISOString()
    });
    
    localStorage.setItem('todos', JSON.stringify(todos));
    input.value = '';
    loadTodos();
}

// Görevi tamamla/tamamlanmamış yap
function toggleTodo(index) {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos[index].completed = !todos[index].completed;
    localStorage.setItem('todos', JSON.stringify(todos));
    loadTodos();
}

// Görevi sil
function deleteTodo(index) {
    if (confirm('Bu görevi silmek istediğinize emin misiniz?')) {
        const todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.splice(index, 1);
        localStorage.setItem('todos', JSON.stringify(todos));
        loadTodos();
    }
}

// İstatistikleri güncelle
function updateStats() {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    const completed = todos.filter(t => t.completed).length;
    
    document.getElementById('totalTodos').textContent = todos.length;
    document.getElementById('completedTodos').textContent = completed;
    
    const percentage = todos.length > 0 ? Math.round((completed / todos.length) * 100) : 0;
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressText').textContent = percentage + '% tamamlandı';
}

// Enter tuşu ile görev ekle
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('todoInput');
    if (input) {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });
    }
});
