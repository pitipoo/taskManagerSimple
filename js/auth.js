// Estado global de autenticación
let currentUser = null;

// Login
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!username || !password) {
        alert('Usuario y contraseña requeridos');
        return;
    }

    const users = Storage.getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        document.getElementById('loginPanel').style.display = 'none';
        document.getElementById('mainPanel').style.display = 'block';
        document.getElementById('currentUser').textContent = user.username;
        document.getElementById('userInitial').textContent = user.username.charAt(0).toUpperCase();
        loadTasks();
        updateStats();
    } else {
        alert('Credenciales inválidas');
    }
}

// Logout
function logout() {
    currentUser = null;
    selectedTaskId = null;
    document.getElementById('loginPanel').style.display = 'block';
    document.getElementById('mainPanel').style.display = 'none';
    clearTaskForm();
}
