// App State & User Management
let state = {
    user: null, // { username, isFollowing }
    activeSection: 'video-hub',
    messages: {
        'general': [
            { sender: 'System', text: 'Welcome to Imperia chat!' }
        ]
    },
    friendRequests: ['Alex', 'TechDev'],
    friends: ['CreatorMain']
};

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    loadFriendsUI();
    loadMessagesUI();
});

// Section Switching
function showSection(sectionId) {
    state.activeSection = sectionId;
    document.querySelectorAll('main > section').forEach(sec => {
        sec.style.display = sec.id === sectionId ? 'block' : 'none';
    });

    if (sectionId === 'messages') loadMessagesUI();
    if (sectionId === 'friends') loadFriendsUI();
}

// Authentication Simulation
function initAuth() {
    const storedUser = localStorage.getItem('imperia_user');
    if (storedUser) {
        state.user = JSON.parse(storedUser);
        updateUserUI();
    } else {
        document.getElementById('followModal').style.display = 'flex';
    }

    document.getElementById('modalFollowBtn').addEventListener('click', () => {
        state.user = { username: 'Guest_' + Math.floor(Math.random()*1000), isFollowing: true };
        localStorage.setItem('imperia_user', JSON.stringify(state.user));
        document.getElementById('followModal').style.display = 'none';
        updateUserUI();
    });

    document.getElementById('authBtn').addEventListener('click', () => {
        document.getElementById('authModal').style.display = 'flex';
    });

    document.getElementById('authSubmitBtn').addEventListener('click', () => {
        const u = document.getElementById('usernameInput').value;
        if (u) {
            state.user = { ...state.user, username: u };
            localStorage.setItem('imperia_user', JSON.stringify(state.user));
            document.getElementById('authModal').style.display = 'none';
            updateUserUI();
        }
    });
}

function updateUserUI() {
    if (state.user) {
        document.getElementById('userHandle').textContent = state.user.username;
        document.getElementById('authBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'inline';
    }
}

// Messaging Logic
document.getElementById('sendMsgBtn').addEventListener('click', () => {
    const input = document.getElementById('msgInput');
    const text = input.value.trim();
    if (text && state.user) {
        if (!state.messages['general']) state.messages['general'] = [];
        state.messages['general'].push({ sender: state.user.username, text });
        input.value = '';
        loadMessagesUI();
    }
});

function loadMessagesUI() {
    const area = document.getElementById('messagesArea');
    area.innerHTML = '';
    const chat = state.messages['general'] || [];
    chat.forEach(msg => {
        const div = document.createElement('div');
        div.textContent = `[${msg.sender}] ${msg.text}`;
        area.appendChild(div);
    });
}

// Friends Logic
function loadFriendsUI() {
    const reqList = document.getElementById('friendRequestsList');
    const friendsList = document.getElementById('friendsList');
    
    reqList.innerHTML = '';
    state.friendRequests.forEach(req => {
        const div = document.createElement('div');
        div.textContent = req + ' ';
        const acceptBtn = document.createElement('button');
        acceptBtn.textContent = 'Accept';
        acceptBtn.onclick = () => acceptFriend(req);
        div.appendChild(acceptBtn);
        reqList.appendChild(div);
    });

    friendsList.innerHTML = '';
    state.friends.forEach(friend => {
        const div = document.createElement('div');
        div.textContent = friend;
        friendsList.appendChild(div);
    });
}

function acceptFriend(name) {
    state.friends.push(name);
    state.friendRequests = state.friendRequests.filter(r => r !== name);
    loadFriendsUI();
}
