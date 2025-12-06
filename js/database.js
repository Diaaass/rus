// Simple database using localStorage
class Database {
  constructor() {
    this.usersKey = 'ukrainian_culture_users';
    this.currentUserKey = 'ukrainian_culture_current_user';
  }

  // Initialize users array if it doesn't exist
  init() {
    if (!localStorage.getItem(this.usersKey)) {
      localStorage.setItem(this.usersKey, JSON.stringify([]));
    }
  }

  // Get all users
  getUsers() {
    this.init();
    return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
  }

  // Save users array
  saveUsers(users) {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  // Register new user
  registerUser(name, email, password) {
    this.init();
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'User with this email already exists' };
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: name,
      email: email,
      password: password, // In production, this should be hashed
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);
    
    return { success: true, message: 'Registration successful!', user: newUser };
  }

  // Login user
  loginUser(email, password) {
    this.init();
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Save current user session
      localStorage.setItem(this.currentUserKey, JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
      }));
      return { success: true, message: 'Login successful!', user: user };
    }

    return { success: false, message: 'Invalid email or password' };
  }

  // Logout user
  logout() {
    localStorage.removeItem(this.currentUserKey);
  }

  // Get current user
  getCurrentUser() {
    const user = localStorage.getItem(this.currentUserKey);
    return user ? JSON.parse(user) : null;
  }

  // Check if user is logged in
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  }
}

// Initialize database instance
const db = new Database();
db.init();

