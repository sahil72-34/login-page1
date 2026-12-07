const modeSwitcher = document.querySelector('.mode-switcher');
const btnShowLogin = document.getElementById('btnShowLogin');
const btnShowRegister = document.getElementById('btnShowRegister');

const loginView = document.getElementById('loginView');
const registerView = document.getElementById('registerView');
const forgotView = document.getElementById('forgotView');

function switchView(target) {
  [loginView, registerView, forgotView].forEach((v) => v.classList.remove('active'));

  if (target === 'login') {
    loginView.classList.add('active');
    modeSwitcher.classList.remove('register-mode');
    btnShowLogin.classList.add('active');
    btnShowRegister.classList.remove('active');
  } else if (target === 'register') {
    registerView.classList.add('active');
    modeSwitcher.classList.add('register-mode');
    btnShowRegister.classList.add('active');
    btnShowLogin.classList.remove('active');
  } else if (target === 'forgot') {
    forgotView.classList.add('active');
    btnShowLogin.classList.remove('active');
    btnShowRegister.classList.remove('active');
  }
}

// Top Switcher Buttons
btnShowLogin.addEventListener('click', () => switchView('login'));
btnShowRegister.addEventListener('click', () => switchView('register'));

// Bottom & Forgot Password Direct Switches
document.getElementById('linkToRegister').addEventListener('click', () => switchView('register'));
document.getElementById('linkToLogin').addEventListener('click', () => switchView('login'));
document.getElementById('openForgot').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('forgot');
});
document.getElementById('backToLogin').addEventListener('click', () => switchView('login'));
document.getElementById('forgotToRegister').addEventListener('click', () => switchView('register'));

// Show / Hide Password Toggle
document.querySelectorAll('.toggle-eye').forEach((eye) => {
  eye.addEventListener('click', () => {
    const input = document.getElementById(eye.getAttribute('data-target'));
    if (input.type === 'password') {
      input.type = 'text';
      eye.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
      input.type = 'password';
      eye.classList.replace('fa-eye-slash', 'fa-eye');
    }
  });
});

// Subtle 3D Tilt on Desktop Mouse Move
const cardWrapper = document.getElementById('cardWrapper');
document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 768) return;
  const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
  const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
  cardWrapper.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Password Strength Meter
const regPassword = document.getElementById('regPassword');
const strengthBar = document.getElementById('strengthBar');
const strengthMsg = document.getElementById('strengthMsg');

regPassword.addEventListener('input', () => {
  const val = regPassword.value;
  let score = 0;
  if (val.length >= 6) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  if (!val) {
    strengthBar.style.width = '0%';
    strengthMsg.textContent = '';
  } else if (score <= 1) {
    strengthBar.style.width = '30%';
    strengthBar.style.background = '#ef4444';
    strengthMsg.textContent = 'Weak password';
  } else if (score <= 3) {
    strengthBar.style.width = '68%';
    strengthBar.style.background = '#f59e0b';
    strengthMsg.textContent = 'Medium strength';
  } else {
    strengthBar.style.width = '100%';
    strengthBar.style.background = '#10b981';
    strengthMsg.textContent = 'Strong & secure password';
  }
});

// Toast Helper
function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.borderLeft = isError ? '4px solid #ef4444' : '4px solid #06b6d4';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// Form Submissions
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  if (!email.includes('@') || !pass) {
    showToast('Please enter valid login credentials.', true);
    return;
  }
  showToast('Login successful! Welcome back.');
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = regPassword.value;
  if (!name || !email.includes('@') || pass.length < 6) {
    showToast('Please complete all fields (min 6-char password).', true);
    return;
  }
  showToast(`Account created for ${name}! You can now Sign In.`);
  setTimeout(() => switchView('login'), 1200);
});

document.getElementById('forgotForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value.trim();
  if (!email.includes('@')) {
    showToast('Please enter a valid registered email.', true);
    return;
  }
  showToast('Password reset link sent to your email!');
});