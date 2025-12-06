// Authentication functions
function showMessage(message, type = 'error') {
  // Remove existing messages
  const existingMsg = document.querySelector('.auth-message');
  if (existingMsg) {
    existingMsg.remove();
  }

  // Create message element
  const msgDiv = document.createElement('div');
  msgDiv.className = `auth-message p-4 rounded-lg mb-4 ${
    type === 'success' 
      ? 'bg-green-600 text-white' 
      : 'bg-red-600 text-white'
  }`;
  msgDiv.textContent = message;

  // Insert before form
  const form = document.querySelector('form');
  if (form) {
    form.parentNode.insertBefore(msgDiv, form);
  }

  // Auto remove after 5 seconds
  setTimeout(() => {
    msgDiv.remove();
  }, 5000);
}

// Handle registration
function handleRegister(event) {
  event.preventDefault();
  
  const form = event.target;
  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value;

  // Validation
  if (!name || !email || !password) {
    showMessage('Please fill in all fields');
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters');
    return;
  }

  // Register user
  const result = db.registerUser(name, email, password);
  
  if (result.success) {
    showMessage(result.message, 'success');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  } else {
    showMessage(result.message);
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  
  const form = event.target;
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value;

  // Validation
  if (!email || !password) {
    showMessage('Please fill in all fields');
    return;
  }

  // Login user
  const result = db.loginUser(email, password);
  
  if (result.success) {
    showMessage(result.message, 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  } else {
    showMessage(result.message);
  }
}

// Check if user is logged in and redirect
function checkAuth() {
  if (db.isLoggedIn() && (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html'))) {
    window.location.href = 'index.html';
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  
  // Attach form handlers by ID
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});

