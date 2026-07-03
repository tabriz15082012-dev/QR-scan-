
if (localStorage.getItem('userRole') !== 'student') {
    window.location.href = window.location.origin + "/index.html";
}

document.getElementById('studentName').innerText = localStorage.getItem('userName');

const qrcodeContainer = document.getElementById("qrcode");
const countdownEl = document.getElementById("countdown");


qrcodeContainer.innerHTML = '<canvas id="qr-canvas"></canvas>';


const qr = new QRious({
    element: document.getElementById('qr-canvas'),
    size: 220,
    background: '#ffffff',
    foreground: '#0f172a',
    level: 'L' 
});

let timeLeft = 15;

function generateQR() {
    const timestamp = Math.floor(Date.now() / 1000);
    const studentName = localStorage.getItem('userName');
    
    // window.location.origin сам поймет адрес Vercel (например, https://xxx.vercel.app)
    const baseUrl = window.location.origin; 
    
    qr.value = `${baseUrl}/dashboard.html?scan_name=${encodeURIComponent(studentName)}&time=${timestamp}`;
}


setInterval(() => {
    timeLeft--;
    countdownEl.innerText = timeLeft;
    if (timeLeft <= 0) {
        generateQR();
        timeLeft = 15;
    }
}, 1000);


generateQR();