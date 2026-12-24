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
    const name = document.querySelector('#signup-name').value;
    const phone = document.querySelector('#signup-mobile').value;
    const dob = document.querySelector('#signup-dob').value;
    const aadhaar = document.querySelector('#signup-aadhaar').value;
    const user = document.querySelector('#username').value;
    const pass = document.querySelector('#password').value;

    const users = JSON.parse(localStorage.getItem('users')) || {};
    users[user] = pass;
    localStorage.setItem('users', JSON.stringify(users));

    alert('खाता बन गया। अब लॉग-इन करें!');
    signupForm.reset();
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('signup-form').classList.add('hidden');
});


        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('signup-form').classList.add('hidden');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.querySelector('#login-user').value;
        const pass = document.querySelector('#login-pass').value;

        const users = JSON.parse(localStorage.getItem('users')) || {};

        if (users[user] && users[user] === pass) {
            localStorage.setItem('user', user);
            authSection.classList.add('hidden');
            appSection.classList.remove('hidden');
            alert('लॉग-इन सफल!');
            setupP2P();
        } else {
            alert('गलत यूज़र या पासवर्ड।');
        }
    });
});

async function setupCrypto() {
    return await window.crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"]
    );
}

let peerConnection;
function setupP2P() {
    const configuration = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
    peerConnection = new RTCPeerConnection(configuration);

    peerConnection.ondatachannel = (event) => {
        const channel = event.channel;
        channel.onmessage = (e) => console.log("Received P2P:", e.data);
    };
}const logoutBtn = document.querySelector('#logout-btn');

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
});


