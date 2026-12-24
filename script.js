// State Management
const appState = {
    isLoggedIn: false,
    currentUser: "Sibigi Mani Nair", // Default host account
    followingSibigi: false
};

// Check if user has followed
const checkFollowStatus = () => {
    const isFollowing = localStorage.getItem('followed_Sibigi');
    if (!isFollowing) {
        showFollowModal();
    } else {
        appState.followingSibigi = true;
    }
};

const showFollowModal = () => {
    let modal = document.getElementById('follow-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'follow-modal';
        modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); z-index:9999; display:flex; align-items:center; justify-content:center; color:#fff;';
        modal.innerHTML = `
            <div style="background:#222; padding:2rem; border-radius:8px; text-align:center; box-shadow:0 4px 15px rgba(0,0,0,0.5);">
                <h2>Welcome to Imperia</h2>
                <p>To continue exploring, please follow the creator:</p>
                <h3 style="color:#60a5fa; margin: 10px 0;">Sibigi Mani Nair</h3>
                <button id="forceFollowBtn" style="padding:12px 24px; background:#2563eb; color:#fff; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">Follow & Enter</button>
            </div>
        `;
        document.body.appendChild(modal);
        
        document.getElementById('forceFollowBtn').addEventListener('click', () => {
            localStorage.setItem('followed_Sibigi', 'true');
            appState.followingSibigi = true;
            document.body.removeChild(modal);
        });
    }
};

// Section Navigation Logic
function showSection(sectionId) {
    // Only allow navigation if user has followed
    if (!localStorage.getItem('followed_Sibigi')) {
        showFollowModal();
        return;
    }

    const sections = ['video-section', 'shorts-section', 'polls-section', 'groups-section', 'feed-section', 'auth-section'];
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    const activeSection = document.getElementById(sectionId);
    if (activeSection) activeSection.style.display = 'block';
}

// Auth simulation
const setupAuth = () => {
    const userInfo = document.getElementById('user-info');
    const authControls = document.getElementById('auth-controls');

    document.getElementById('loginBtn').addEventListener('click', () => {
        appState.isLoggedIn = true;
        userInfo.textContent = `Welcome, ${appState.currentUser}`;
        alert("Logged in!");
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        appState.isLoggedIn = false;
        userInfo.textContent = "Please sign in";
        alert("Logged out.");
    });

    const deleteBtn = document.getElementById('deleteAccountBtn');
    if(deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if(confirm("Are you sure you want to delete your account?")) {
                localStorage.removeItem('followed_Sibigi');
                appState.followingSibigi = false;
                appState.isLoggedIn = false;
                alert("Account deleted.");
                location.reload();
            }
        });
    }
};

// Social Feed Logic
const setupFeed = () => {
    const postBtn = document.getElementById('submitPostBtn');
    const postInput = document.getElementById('postInput');
    const postsContainer = document.getElementById('postsContainer');

    postBtn.addEventListener('click', () => {
        const text = postInput.value.trim();
        if (text === "") return;

        const postElement = document.createElement('div');
        postElement.style.cssText = 'background:#222; padding:10px; margin-bottom:10px; border-radius:4px;';
        postElement.innerHTML = `<p><strong>${appState.currentUser}</strong></p><p>${text}</p>`;

        postsContainer.prepend(postElement);
        postInput.value = '';
    });
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupAuth();
    setupFeed();
    checkFollowStatus();
    // Default view
    showSection('video-section');
});
