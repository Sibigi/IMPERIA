let isSignupMode = false;
let isAuthenticated = false;

function toggleAuthMode() {
    isSignupMode = !isSignupMode;
    document.getElementById('login-form').classList.toggle('hidden', isSignupMode);
    document.getElementById('signup-form').classList.toggle('hidden', !isSignupMode);
    document.getElementById('authSubtitle').textContent = isSignupMode
        ? 'Create a new account to join IMPERIA.'
        : 'Welcome to IMPERIA Festive Edition. Log in to continue.';
    document.getElementById('switchBtn').textContent = isSignupMode
        ? 'Already have an account? Log In'
        : "Don't have an account? Sign Up";
}

function handleAuth(event, type) {
    event.preventDefault();
    if (type === 'signup') {
        const username = document.getElementById('signup-username').value.trim();
        if (username) {
            document.getElementById('displayName').textContent = username;
        }
    } else {
        const emailOrUser = document.getElementById('login-email').value.trim();
        if (emailOrUser) {
            document.getElementById('displayName').textContent = emailOrUser.split('@')[0];
        }
    }
    isAuthenticated = true;
    updateView();
}

function showProfile(event) {
    event.preventDefault();
    document.getElementById('profileSection').classList.remove('hidden');
    document.querySelector('.feed-grid').classList.add('hidden');
}

function showFeed(event) {
    event.preventDefault();
    document.getElementById('profileSection').classList.add('hidden');
    document.querySelector('.feed-grid').classList.remove('hidden');
}

function logout() {
    isAuthenticated = false;
    document.getElementById('displayName').textContent = 'Sibigi Mani Nair';
    updateView();
}

function updateView() {
    document.getElementById('auth-section').classList.toggle('hidden', isAuthenticated);
    document.getElementById('app-content').classList.toggle('hidden', !isAuthenticated);
    document.getElementById('logoutBtn').classList.toggle('hidden', !isAuthenticated);
}
