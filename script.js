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
        name: 'Sibigi Mani Nair',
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
    { id: 1, title: 'Imperia Overview', url: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4' },
    { id: 2, title: 'Data Workflow', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' }
];

const renderVideoHub = () => {
    const videoFeed = document.getElementById('video-feed');
    videoFeed.innerHTML = videos.map(v => `
        <div class="video-item">
            <h3>${v.title}</h3>
            <video width="100%" controls>
                <source src="${v.url}" type="video/mp4">
            </video>
        </div>
    `).join('');
};

// Shorts Feed Logic
const shorts = [
    { id: 1, title: 'Quick Tip 1', author: '@creatorA', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id: 2, title: 'Sneak Peek', author: '@creatorB', url: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4' }
];

const renderShorts = () => {
    const shortsContainer = document.getElementById('shorts-container');
    shortsContainer.innerHTML = shorts.map(s => `
        <div class="shorts-item">
            <h4>${s.title} <small>${s.author}</small></h4>
            <video width="100%" height="400" controls>
                <source src="${s.url}" type="video/mp4">
            </video>
        </div>
    `).join('');
};

// Interactive Polls Logic
let polls = [
    { id: 1, question: 'What feature should we launch next?', options: ['Monetization Tools', 'Live Streaming', 'AI Moderation'], votes: [120, 85, 45] }
];

const renderPolls = () => {
    const pollsContainer = document.getElementById('polls-container');
    pollsContainer.innerHTML = polls.map(p => `
        <div class="poll-item">
            <h3>${p.question}</h3>
            ${p.options.map((opt, index) => `
                <button onclick="vote(${p.id}, ${index})" style="display:block; margin:5px 0;">
                    ${opt} (${p.votes[index]} votes)
                </button>
            `).join('')}
        </div>
    `).join('');
};

window.vote = (pollId, optionIndex) => {
    const poll = polls.find(p => p.id === pollId);
    if (poll) {
        poll.votes[optionIndex]++;
        renderPolls();
    }
};

// Community Groups Logic
const groups = [
    { id: 1, name: 'Content Creators Hub', members: '15,000 members' },
    { id: 2, name: 'Web Devs & Tech', members: '8,200 members' }
];

const renderGroups = () => {
    const groupsContainer = document.getElementById('groups-container');
    groupsContainer.innerHTML = groups.map(g => `
        <div class="group-item">
            <h3>${g.name}</h3>
            <p>${g.members}</p>
            <button onclick="alert('Joined ${g.name}')">Join Group</button>
        </div>
    `).join('');
};

// Social Feed Logic
let posts = [
    { author: 'Sibigi Mani Nair', content: 'Welcome to the new Imperia experience!' }
];

const renderSocialFeed = () => {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = posts.map(p => `
        <div class="post">
            <strong>${p.author}</strong>
            <p>${p.content}</p>
        </div>
    `).join('');
};

const handleCreatePost = () => {
    const postInput = document.getElementById('postInput');
    const content = postInput.value.trim();
    if (content && currentUser) {
        posts.unshift({
            author: currentUser.name,
            content: content
        });
        postInput.value = '';
        renderSocialFeed();
    } else if (!currentUser) {
        alert('Please log in to post.');
    } else {
        alert('Post content cannot be empty.');
    }
};

// Navigation Logic
const setupNavigation = () => {
    const sections = ['feed-section', 'video-section', 'shorts-section', 'polls-section', 'groups-section', 'auth-section'];

    const showSection = (id) => {
        sections.forEach(s => {
            document.getElementById(s).style.display = (s === id) ? 'block' : 'none';
        });
    };

    document.getElementById('feedBtn').addEventListener('click', () => showSection('feed-section'));
    document.getElementById('videoBtn').addEventListener('click', () => {
        showSection('video-section');
        renderVideoHub();
    });
    document.getElementById('shortsBtn').addEventListener('click', () => {
        showSection('shorts-section');
        renderShorts();
    });
    document.getElementById('pollsBtn').addEventListener('click', () => {
        showSection('polls-section');
        renderPolls();
    });
    document.getElementById('groupsBtn').addEventListener('click', () => {
        showSection('groups-section');
        renderGroups();
    });
    document.getElementById('analyticsBtn').addEventListener('click', () => {
        alert('Analytics view linked to dashboard.');
    });
};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('deleteAccountBtn').addEventListener('click', handleDeleteAccount);
    document.getElementById('submitPostBtn').addEventListener('click', handleCreatePost);

    setupNavigation();
    updateAuthUI();
    renderSocialFeed();
});
