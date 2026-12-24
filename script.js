let isAuthenticated = false;
let selectedGender = null;

function toggleAuthMode() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const authGroup = document.getElementById('auth-group');
    const switchBtn = document.getElementById('switchBtn');
    const authTitle = document.getElementById('auth-title');
    
    const authSubtitle = document.getElementById('auth-subtype');

    if (!loginForm || !signupForm) return;

    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');

    if (signupForm.classList.contains('hidden')) {
        if (authGroup) authGroup.classList.remove('hidden');
        if (authTitle) authTitle.textContent = 'Welcome back';
        if (authSubtitle) authSubtitle.textContent = 'Please log in to continue';
        if (switchBtn) switchBtn.textContent = "Don't have an account? Sign Up";
    } else {
        if (authGroup) authGroup.classList.add('hidden');
        if (authTitle) authTitle.textContent = 'Create an account to join IMPERIA';
        if (authSubtitle) authSubtitle.textContent = 'Please fill in the details';
        if (switchBtn) switchBtn.textContent = 'Already have an account? Log in';
    }
}

window.recaptchaVerifier = null;
function setupRecaptcha() {
    if (!window.recaptchaVerifier && typeof firebase !== 'undefined') {
        window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
            size: 'invisible',
            callback: () => {}
        });
    }
}

function sendOTP() {
    setupRecaptcha();
    const phoneEl = document.getElementById('signup-phone');
    const phoneInput = phoneEl ? phoneEl.value.trim() : '';

    if (!phoneInput) {
        alert('Please enter a 10-digit mobile number.');
        return;
    }

    const phoneNumber = phoneInput.startsWith('+') ? phoneInput : '+91' + phoneInput;

    firebase.auth().signInWithPhoneNumber(phoneNumber, window.recaptchaVerifier)
        .then((confirmationResult) => {
            window.confirmationResult = confirmationResult;
            const otpSection = document.getElementById('otp-section');
            const sendBtn = document.querySelector('button[onclick="sendOTP()"]');
            const otpStatus = document.getElementById('otp-status');

            if (otpSection) otpSection.classList.remove('hidden');
            if (sendBtn) sendBtn.style.display = 'none';
            if (otpStatus) otpStatus.textContent = 'OTP sent! Please enter the 6-digit code.';
        })
        .catch((error) => {
            alert('Error sending OTP: ' + error.message);
            console.error(error);
        });
}

function verifyOTP() {
    const otpInput = document.getElementById('otp-code') || document.getElementById('signup-otp');
    const code = otpInput ? otpInput.value.trim() : '';

    if (!code || code.length !== 6) {
        alert('Please enter the 6-digit OTP code.');
        return;
    }

    if (!window.confirmationResult) {
        alert('Please request an OTP first.');
        return;
    }

    window.confirmationResult.confirm(code)
        .then((result) => {
            const user = result.user;
            isAuthenticated = true;
            localStorage.setItem('imperia_user', JSON.stringify({ uid: user.uid, phone: user.phoneNumber }));
            const otpStatus = document.getElementById('otp-status');
            if (otpStatus) otpStatus.textContent = 'Phone verified successfully!';
            showScreen('gender-section');
        })
        .catch((error) => {
            alert('Invalid OTP: ' + error.message);
            console.error(error);
        });
}

function loginUser(event) {
    if (event) event.preventDefault();
    const phoneEl = document.getElementById('login-phone') || document.getElementById('login-email');
    const passEl = document.getElementById('login-password');
    const identifier = phoneEl ? phoneEl.value.trim() : '';
    const password = passEl ? passEl.value.trim() : '';

    if (!identifier || !password) {
        alert('Please enter your login details.');
        return;
    }

    if (typeof firebase !== 'undefined' && identifier.includes('@')) {
        firebase.auth().signInWithEmailAndPassword(identifier, password)
            .then(() => {
                isAuthenticated = true;
                showScreen('app-section');
            })
            .catch((error) => {
                alert('Login failed: ' + error.message);
                console.error(error);
            });
    } else {
        isAuthenticated = true;
        showScreen('app-section');
    }
}

function selectGender(gender, element) {
    selectedGender = gender;
    localStorage.setItem('imperia_gender', gender);
    document.querySelectorAll('.gender-option').forEach((btn) => btn.classList.remove('selected'));
    if (element) element.classList.add('selected');
}

function confirmGender() {
    if (!selectedGender) {
        alert('Please select a gender to continue.');
        return;
    }
    showScreen('app-section');
}

function showScreen(sectionId) {
    document.querySelectorAll('.screen, .app-screen').forEach((sec) => sec.classList.add('hidden'));
    const target = document.getElementById(sectionId);
    if (target) target.classList.remove('hidden');
}

function navigateTo(tabId) {
    document.querySelectorAll('.tab-content, .page-section').forEach((sec) => sec.classList.add('hidden'));
    const target = document.getElementById(tabId);
    if (target) target.classList.remove('hidden');
}

function logoutUser() {
    const finishLogout = () => {
        isAuthenticated = false;
        selectedGender = null;
        localStorage.removeItem('imperia_user');
        showScreen('auth-section');
    };

    if (typeof firebase !== 'undefined' && firebase.auth().currentUser) {
        firebase.auth().signOut().then(finishLogout).catch(console.error);
    } else {
        finishLogout();
    }
}

function deleteAccount() {
    if (!confirm('Are you sure you want to permanently delete your IMPERIA account?')) return;

    const user = typeof firebase !== 'undefined' ? firebase.auth().currentUser : null;

    if (user) {
        user.delete()
            .then(() => {
                isAuthenticated = false;
                selectedGender = null;
                localStorage.removeItem('imperia_user');
                localStorage.removeItem('imperia_gender');
                alert('Your account has been deleted.');
                showScreen('auth-section');
            })
            .catch((error) => {
                if (error.code === 'auth/requires-recent-login') {
                    alert('For security, please log out and log back in before deleting your account.');
                } else {
                    alert('Could not delete account: ' + error.message);
                }
                console.error(error);
            });
    } else {
        localStorage.removeItem('imperia_user');
        localStorage.removeItem('imperia_gender');
        isAuthenticated = false;
        alert('Local account data cleared.');
        showScreen('auth-section');
    }
}
// IMPERIA - User Fetching, Friend Requests & Blocking (Firebase Firestore)
// Requires Firebase Auth + Firestore SDKs loaded in index.html.

function getCurrentUid() {
    if (typeof firebase !== 'undefined' && firebase.auth().currentUser) {
        return firebase.auth().currentUser.uid;
    }
    try {
        const saved = JSON.parse(localStorage.getItem('imperia_user') || 'null');
        return saved && saved.uid ? saved.uid : null;
    } catch {
        return null;
    }
}

function getDb() {
    if (typeof firebase === 'undefined' || !firebase.firestore) {
        throw new Error('Firebase Firestore is not loaded.');
    }
    return firebase.firestore();
}

// 1. Fetch users (excludes current user and blocked users)
async function fetchUsers(searchQuery = '') {
    const myUid = getCurrentUid();
    if (!myUid) throw new Error('User is not logged in.');

    const db = getDb();
    const myDoc = await db.collection('users').doc(myUid).get();
    const myData = myDoc.exists ? myDoc.data() : {};
    const blocked = new Set(myData.blockedUsers || []);
    
    const friends = new Set(myData.friends || []);

    const snapshot = await db.collection('users').get();
    const query = searchQuery.trim().toLowerCase();

    return snapshot.docs
        .filter((doc) => doc.id !== myUid && !blocked.has(doc.id))
        .map((doc) => ({ uid: doc.id, …doc.data() }))
        .filter((user) => {
            if ((user.blockedUsers || []).includes(myUid)) return false;
            if (!query) return true;
            const name = (user.name || user.fullName || '').toLowerCase();
            const username = (user.username || '').toLowerCase();
            return name.includes(query) || username.includes(query);
        })
        .map((user) => ({
            uid: user.uid,
            name: user.name || user.fullName || 'IMPERIA User',
            username: user.username || '',
            isFriend: friends.has(user.uid)
        }));
}

// 2. Send a friend request
async function sendFriendRequest(targetUid) {
    const myUid = getCurrentUid();
    if (!myUid) throw new Error('User is not logged in.');
    if (!targetUid || targetUid === myUid) throw new Error('Invalid recipient.');

    const db = getDb();

    // Check block status
    const [myDoc, targetDoc] = await Promise.all([
        db.collection('users').doc(myUid).get(),
        db.collection('users').doc(targetUid).get()
    ]);
    const myBlocked = (myDoc.exists && myDoc.data().blockedUsers) || [];
    const targetBlocked = (targetDoc.exists && targetDoc.data().blockedUsers) || [];

    if (myBlocked.includes(targetUid) || targetBlocked.includes(myUid)) {
        throw new Error('Cannot send friend request to this user.');
    }

    // Prevent duplicate pending requests
    const existing = await db.collection('friendRequests')
        .where('fromUid', '==', myUid)
        .where('toUid', '==', targetUid)
        .where('status', '==', 'pending')
        .get();

    if (!existing.empty) {
        return { alreadySent: true, id: existing.docs[0].id };
    }

    const ref = await db.collection('friendRequests').add({
        fromUid: myUid,
        toUid: targetUid,
        status: 'pending',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    return { id: ref.id, status: 'pending' };
}

// 3. Fetch incoming pending friend requests
async function fetchFriendRequests() {
    const myUid = getCurrentUid();
    if (!myUid) throw new Error('User is not logged in.');

    const db = getDb();
    const snapshot = await db.collection('friendRequests')
        .where('toUid', '==', myUid)
        .where('status', '==', 'pending')
        .get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

// 4. Accept a friend request
async function acceptFriendRequest(requestId, fromUid) {
    const myUid = getCurrentUid();
    if (!myUid) throw new Error('User is not logged in.');

    const db = getDb();
    const batch = db.batch();

    const reqRef = db.collection('friendRequests').doc(requestId);
    batch.update(reqRef, {
        status: 'accepted',
        respondedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    const myRef = db.collection('users').doc(myUid);
    const senderRef = db.collection('users').doc(fromUid);

    batch.set(myRef, {
        friends: firebase.firestore.FieldValue.arrayUnion(fromUid)
    }, { merge: true });

    batch.set(senderRef, {
        friends: firebase.firestore.FieldValue.arrayUnion(myUid)
    }, { merge: true });

    await batch.commit();

    return { status: 'accepted', friendUid: fromUid };
}

// 5. Block a user (also removes friendship and pending requests)
async function blockUser(targetUid) {
    const myUid = getCurrentUid();
    if (!myUid) throw new Error('User is not logged in.');
    if (!targetUid || targetUid === myUid) throw new Error('Invalid user.');

    const db = getDb();
    const batch = db.batch();

    const myRef = db.collection('users').doc(myUid);
    const targetRef = db.collection('users').doc(targetUid);

    batch.set(myRef, {
        blockedUsers: firebase.firestore.FieldValue.arrayUnion(targetUid),
        friends: firebase.firestore.FieldValue.arrayRemove(targetUid)
    }, { merge: true });

    batch.set(targetRef, {
        friends: firebase.firestore.FieldValue.arrayRemove(myUid)
    }, { merge: true });

    // Remove any pending friend requests in either direction
    const [sent, received] = await Promise.all([
        db.collection('friendRequests')
            .where('fromUid', '==', myUid)
            .where('toUid', '==', targetUid)
            .where('status', '==', 'pending')
            .get(),
        db.collection('friendRequests')
            .where('fromUid', '==', targetUid)
            .where('toUid', '==', myUid)
            .where('status', '==', 'pending')
            .get()
    ]);

    sent.docs.forEach((doc) => batch.delete(doc.ref));
    received.docs.forEach((doc) => batch.delete(doc.ref));

    await batch.commit();

    return { status: 'blocked', blockedUid: targetUid };
}

