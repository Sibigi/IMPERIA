// State Management
let isVerified = false;
let isLive = false;

// Language Dictionary
const translations = {
    en: {
        title: "Verify Identity",
        namePlaceholder: "Full Name as per Aadhaar"
    },
    hi: {
        title: "पहचान सत्यापित करें",
        namePlaceholder: "आधार के अनुसार पूरा नाम"
    }
};

// Language Selection Logic
function changeLanguage(lang) {
    const titleElement = document.querySelector('#auth-section h1');
    const inputElement = document.getElementById('aadhaar-name');

    if (translations[lang]) {
        titleElement.innerText = translations[lang].title;
        inputElement.placeholder = translations[lang].namePlaceholder;
    }
}

// Camera & Identity Verification
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById('camera-stream').srcObject = stream;
    } catch (err) {
        console.error("Camera access denied:", err);
        alert("Camera permission is required for identity verification.");
    }
}

function captureFace() {
    // Logic to capture frame and send to AI/Backend for verification
    alert("Face captured. Running AI verification...");
    
    // Mocking success
    document.getElementById('submit-btn').disabled = false;
}

function handleOnboarding(event) {
    event.preventDefault();
    isVerified = true;
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('app-section').classList.remove('hidden');
    initAdmin();
}

// Admin Management
const users = [
    { id: 1, name: "Aarav Sharma", status: "active" },
    { id: 2, name: "Priya Patel", status: "active" }
];

function initAdmin() {
    const list = document.getElementById('user-list');
    list.innerHTML = ''; // Clear existing
    users.forEach(user => {
        const div = document.createElement('div');
        div.innerHTML = `${user.name} 
            <button onclick="blockUser(${user.id})">Block</button>
            <button onclick="deleteUser(${user.id})">Delete</button>`;
        list.appendChild(div);
    });
}

function blockUser(id) {
    alert(`User ${id} blocked for 24 hours due to policy violation.`);
    // Integration: Call POST /api/admin/block { userId: id }
}

function deleteUser(id) {
    alert(`User ${id} completely removed from database.`);
    // Integration: Call DELETE /api/admin/user { userId: id }
}

// Media Handling & AI Moderation
function handleMediaUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Trigger AI Verification before uploading to feed
    alert("AI Moderation scanning video for violations...");
    
    // Integration: Send file to AI moderation API (e.g., AWS Rekognition)
    const isSafe = true; // Placeholder for AI response

    if (isSafe) {
        const videoElement = document.createElement('video');
        videoElement.src = URL.createObjectURL(file);
        videoElement.controls = true;
        videoElement.width = 300;
        document.getElementById('feed-container').appendChild(videoElement);
    } else {
        alert("Content violation detected. Account flagged.");
    }
}

function startLiveStream() {
    if (!isLive) {
        alert("Starting live stream. AI monitoring active.");
        isLive = true;
        // Integration: Initialize WebRTC stream
    } else {
        alert("Ending live stream.");
        isLive = false;
    }
}
