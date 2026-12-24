// User Auth & Account Management
let currentUser = null;

const updateAuthUI = () => {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');

    if (currentUser) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        deleteAccountBtn.style.display = 'inline-block';
    } else {
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        deleteAccountBtn.style.display = 'none';
    }
};

const handleLogin = () => {
    // Simulate User Login
    currentUser = {
        id: 'user_' + Date.now(),
        name: 'Alex Johnson',
        role: 'creator'
    };
    alert('Logged in as ' + currentUser.name);
    updateAuthUI();
};

const handleLogout = () => {
    currentUser = null;
    alert('Logged out.');
    updateAuthUI();
};

const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        currentUser = null;
        alert('Account deleted.');
        updateAuthUI();
    }
};

// Video Hub Logic
const videos = [
    { id: 1, title: 'Imperia Overview', url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    { id: 2, title: 'Data Workflow', url: 'https://www.w3schools.com/html/movie.mp4' }
];

const renderVideoHub = () => {
    const videoFeed = document.getElementById('video-feed');
    videoFeed.innerHTML = videos.map(v => `
        <div class="video-item">
            <h3>${v.title}</h3>
            <<video width="320" height="240" controls>
                <source src="${v.url}" type="video/mp4">
            </video>

        </div>
    `).join('');
};

// Social Feed Logic
let posts = [
    { author: 'Alex Johnson', content: 'Building the future with Imperia!' }
];

const renderSocialFeed = () => {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = posts.map(p => `
        <div class="post">
            <strong>${p.author}</strong>
            <p>${p.p.content}</p>
