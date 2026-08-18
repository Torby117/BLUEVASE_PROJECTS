<<<<<<< HEAD
const form = document.getElementById('loginForm');
const greet = document.getElementById('greet');
const user = document.getElementById('user');
const pass = document.getElementById('pass');
const userError = document.getElementById('userError');
const passError = document.getElementById('passError');

// Suppress native popup — show custom error messages instead
if (user) {
    user.addEventListener('invalid', function (e) {
        e.preventDefault();
        userError.textContent = 'Please enter your username.';
    });
    user.addEventListener('input', function () {
        userError.textContent = '';
    });
}

if (pass) {
    pass.addEventListener('invalid', function (e) {
        e.preventDefault();
        passError.textContent = 'Please enter your password.';
    });
    pass.addEventListener('input', function () {
        passError.textContent = '';
    });
}

// On valid submit — navigate to dashboard with username in URL
if (form) {
    form.onsubmit = function (e) {
        e.preventDefault();
        window.location.href = 'dashboard.html?user=' + user.value;
    };
}

// On the dashboard page — read the username from the URL
if (greet) {
    const params = new URLSearchParams(window.location.search);
    const username = params.get('user');
    greet.textContent = 'WELCOME ' + (username ? username.toUpperCase() : 'GUEST');
}




=======
const form = document.getElementById('loginForm');
const greet = document.getElementById('greet');
const user = document.getElementById('user');
const pass = document.getElementById('pass');
const userError = document.getElementById('userError');
const passError = document.getElementById('passError');

// Suppress native popup — show custom error messages instead
if (user) {
    user.addEventListener('invalid', function (e) {
        e.preventDefault();
        userError.textContent = 'Please enter your username.';
    });
    user.addEventListener('input', function () {
        userError.textContent = '';
    });
}

if (pass) {
    pass.addEventListener('invalid', function (e) {
        e.preventDefault();
        passError.textContent = 'Please enter your password.';
    });
    pass.addEventListener('input', function () {
        passError.textContent = '';
    });
}

// On valid submit — navigate to dashboard with username in URL
if (form) {
    form.onsubmit = function (e) {
        e.preventDefault();
        window.location.href = 'dashboard.html?user=' + user.value;
    };
}

// On the dashboard page — read the username from the URL
if (greet) {
    const params = new URLSearchParams(window.location.search);
    const username = params.get('user');
    greet.textContent = 'WELCOME ' + (username ? username.toUpperCase() : 'GUEST');
}




>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
