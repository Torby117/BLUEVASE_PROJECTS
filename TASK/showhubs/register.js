const registerForm = document.getElementById('registerForm');
const regUser = document.getElementById('regUser');
const regEmail = document.getElementById('regEmail');
const regPass = document.getElementById('regPass');
const regConfirm = document.getElementById('regConfirm');

const regUserError = document.getElementById('regUserError');
const regEmailError = document.getElementById('regEmailError');
const regPassError = document.getElementById('regPassError');
const regConfirmError = document.getElementById('regConfirmError');

// Suppress native popups — show custom errors
regUser.addEventListener('invalid', e => { e.preventDefault(); regUserError.textContent = 'Please enter a username.'; });
regUser.addEventListener('input', () => regUserError.textContent = '');

regEmail.addEventListener('invalid', e => { e.preventDefault(); regEmailError.textContent = 'Please enter a valid email.'; });
regEmail.addEventListener('input', () => regEmailError.textContent = '');

regPass.addEventListener('invalid', e => {
    e.preventDefault();
    regPassError.textContent = regPass.validity.tooShort
        ? 'Password must be at least 6 characters.'
        : 'Please enter a password.';
});
regPass.addEventListener('input', () => regPassError.textContent = '');

regConfirm.addEventListener('input', () => regConfirmError.textContent = '');

// On submit — check passwords match, then redirect
registerForm.onsubmit = function (e) {
    e.preventDefault();
    if (regPass.value !== regConfirm.value) {
        regConfirmError.textContent = 'Passwords do not match.';
        return;
    }
    // Registration successful — go to login
    window.location.href = 'login.html';
};
