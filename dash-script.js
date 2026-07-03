// Читаем параметры из ссылки
const urlParams = new URLSearchParams(window.location.search);
const scannedName = urlParams.get('scan_name');

// ОБНОВЛЕННАЯ ЗАЩИТА:
// Если пользователь НЕ ментор И при этом он НЕ сканирует ученика (нет параметра scan_name),
// вот тогда мы его выкидываем на главную. 
if (localStorage.getItem('userRole') !== 'mentor' && !scannedName) {
    window.location.href = window.location.origin + "/index.html";
}

document.getElementById('mentorName').innerText = localStorage.getItem('userName') || "Устройство сканирования";

// Массив для хранения пришедших студентов
const mockStudents = [];

// Если ссылка содержит имя ученика — добавляем его!
if (scannedName) {
    const now = new Date();
    const currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    mockStudents.push({
        name: decodeURIComponent(scannedName),
        present: true,
        time: currentTime
    });
    
    // ВАЖНО: Пока убираем строчку window.history.replaceState, чтобы ты точно видел результат на экране телефона!
}

function renderStudents() {
    const tbody = document.getElementById('studentsList');
    tbody.innerHTML = "";

    if (mockStudents.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: #94a3b8; padding: 20px;">Пока никто не отметился</td></tr>`;
        return;
    }
    
    mockStudents.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${student.name}</td>
            <td><span class="badge ${student.present ? 'present' : 'absent'}">${student.present ? 'Пришёл' : 'Отсутствует'}</span></td>
            <td style="color: #94a3b8;">${student.time}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Рисуем таблицу
renderStudents();