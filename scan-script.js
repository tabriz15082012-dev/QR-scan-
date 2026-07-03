// Защита экрана: если зашёл не ученик, выкидываем на главную
if (localStorage.getItem('userRole') !== 'student') {
    window.location.href = window.location.origin + "/index.html";
}

document.getElementById('studentName').innerText = localStorage.getItem('userName');

const qrcodeContainer = document.getElementById("qrcode");
const countdownEl = document.getElementById("countdown");

// Создаем холст (canvas) внутри нашего контейнера для нового QR-кода
qrcodeContainer.innerHTML = '<canvas id="qr-canvas"></canvas>';

// Инициализируем супер-надежную библиотеку QRious
const qr = new QRious({
    element: document.getElementById('qr-canvas'),
    size: 220,
    background: '#ffffff',
    foreground: '#0f172a',
    level: 'L' // Легкий уровень коррекции, чтобы код считывался быстрее
});

let timeLeft = 15;

function generateQR() {
    const timestamp = Math.floor(Date.now() / 1000);
    const studentName = localStorage.getItem('userName');
    
    // Компактная и надежная строка: "Имя|Время"
    // Новый генератор без проблем съест любую длину
    qr.value = `${studentName}|${timestamp}`;
}

// Таймер обновления
setInterval(() => {
    timeLeft--;
    countdownEl.innerText = timeLeft;
    if (timeLeft <= 0) {
        generateQR();
        timeLeft = 15;
    }
}, 1000);

// Первый запуск
generateQR();