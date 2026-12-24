document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('#login-form');
    const signupForm = document.querySelector('#signup-form');
    const authSection = document.querySelector('#auth-section');
    const appSection = document.querySelector('#app-section');

    if (localStorage.getItem('user')) {
        authSection.classList.add('hidden');
        appSection.classList.remove('hidden');
    }

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.querySelector('#signup-user').value;
        const pass = document.querySelector('#signup-pass').value;

        const users = JSON.parse(localStorage.getItem('users') || '{}');
        users[user] = pass;
        localStorage.setItem('users', JSON.stringify(users));

        alert('खाता बन गया! अब लॉग-इन करें।');
        signupForm.reset();
        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('signup-form').classList.add('hidden');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.querySelector('#login-user').value;
        const pass = document.querySelector('#login-pass').value;

        const users = JSON.parse(localStorage.getItem('users') || '{}');

        if (users[user] && users[user] === pass) {
            localStorage.setItem('user', user);
            authSection.classList.add('hidden');
            appSection.classList.remove('hidden');
            alert('लॉग-इन सफल!');
        } else {
            alert('गलत यूज़रनेम या पासवर्ड.');
        }
    });
});
