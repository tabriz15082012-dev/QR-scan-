
if (localStorage.getItem('userRole') !== 'mentor') {
    window.location.href = window.location.origin + "/index.html";
}

document.getElementById('mentorName').innerText = localStorage.getItem('userName');


const mockStudents = [];


const urlParams = new URLSearchParams(window.location.search);
const scannedName = urlParams.get('scan_name');

if (scannedName) {
    const now = new Date();
    const currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    
    mockStudents.push({
        name: decodedName = decodeURIComponent(scannedName),
        present: true,
        time: currentTime
    });
    
    
    window.history.replaceState({}, document.title, window.location.pathname);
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


renderStudents();