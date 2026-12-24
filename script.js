let isAuthenticated = false;

function toggleAuthMode() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const authGroup = document.getElementById('auth-group');
    const switchBtn = document.getElementById('switchBtn');
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');

    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');

    if (signupForm.classList.contains('hidden')) {
        authGroup.classList.remove('hidden');
        title.textContent = 'Welcome back';
        subtitle.textContent = 'Please log in to continue.';
        switchBtn.textContent = "Don't have an account? Sign Up";
    } else {
        authGroup.classList.add('hidden');
        title.textContent = 'Create an account to join IMPERIA';
        subtitle.textContent = 'Please fill in the details.';
        switchBtn.textContent = 'Already have an account? Log In';
    }
}

function handleAuth(event) {
    event.preventDefault();
    const formId = event.target.id;

    if (formId === 'signup-form') {
        const fullname = document.getElementById('signup-name').value.trim();
        const phone = document.getElementById('signup-phone').value.trim();
        const dob = document.getElementById('signup-dob').value.trim();
        const aadhaar = document.getElementById('signup-aadhaar').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const username = document.getElementById('signup-username').value.trim();
        const password = document.getElementById('signup-password').value.trim();

        if (!fullname || !phone || !dob || !aadhaar || !email || !username || !password) {
            alert('Please fill in all required fields.');
            return;
        }

        console.log('Registering user:', { fullname, username, email, phone });
        
        // Initialize Phone Auth via reCAPTCHA or standard flow when ready
        // window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', { 'size': 'invisible' });
        
        isAuthenticated = true;
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('app-content').classList.remove('hidden');

    } else if (formId === 'login-form') {
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();

        if (!email || !password) {
            alert('Please enter both email and password.');
            return;
        }

        console.log('Logging in user:', email);
        isAuthenticated = true;
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('app-content').classList.remove('hidden');
    }
}

function logout() {
    isAuthenticated = false;
    document.getElementById('app-content').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
}
