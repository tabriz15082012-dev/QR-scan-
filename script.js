let selectedRole = '';
let userEmail = '';

function selectRole(role) {
    selectedRole = role;
    document.getElementById('roleStep').style.display = 'none';
    document.getElementById('authStep').style.display = 'block';
}

function handleGoogleLogin(response) {
    
    const payload = parseJwt(response.credential);
    userEmail = payload.email;
    goToNameStep();
}

function fakeGoogleLogin() {
    userEmail = "test@codify.com";
    goToNameStep();
}

function goToNameStep() {
    document.getElementById('authStep').style.display = 'none';
    document.getElementById('nameStep').style.display = 'block';
}

function saveNameAndRedirect() {
    const name = document.getElementById('userNameInput').value.trim();
    if (!name) {
        alert("Пожалуйста, введите имя!");
        return;
    }

    
    localStorage.setItem('userName', name);
    localStorage.setItem('userRole', selectedRole);

    
    if (selectedRole === 'student') {
        window.location.href = window.location.origin + "/scan.html";
    } else if (selectedRole === 'mentor') {
        window.location.href = window.location.origin + "/dashboard.html";
    }
}

function parseJwt(token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(window.atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
}