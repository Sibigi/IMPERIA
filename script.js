​// IMPERIA - Complete script.js (Active Firebase Auth, No Mock Stubs)
​// Global State
let currentUser = null;
let confirmationResult = null;
let recaptchaVerifier = null;
​// Ensure Firestore reference is available (assumes firebaseConfig is initialized in HTML)
const auth = firebase.auth();
const db = firebase.firestore();
​// 1. Multi-Page Navigation
function navigateTo(screenId) {
const screens = document.querySelectorAll('.screen, .page');
screens.forEach((screen) => {
screen.style.display = 'none';
screen.classList.remove('active');
});
​const target = document.getElementById(screenId);
if (target) {
target.style.display = 'block';
target.classList.add('active');
} else {
console.error("Screen not found:", screenId);
}
}
​// 2. reCAPTCHA Setup
function setupRecaptcha(containerId = 'recaptcha-container') {
if (!recaptchaVerifier) {
recaptchaVerifier = new firebase.auth.RecaptchaVerifier(containerId, {
size: 'invisible',
callback: () => {
console.log("reCAPTCHA verified");
},
'expired-callback': () => {
console.warn("reCAPTCHA expired. Resetting...");
if (recaptchaVerifier) {
recaptchaVerifier.clear();
recaptchaVerifier = null;
}
}
});
}
return recaptchaVerifier;
}
​// 3. Phone Auth: Send OTP & Verify OTP
function sendOTP() {
const phoneInput = document.getElementById('phone-number');
if (!phoneInput) {
alert("फोन नंबर इनपुट फील्ड नहीं मिला।");
return;
}
​let phoneNumber = phoneInput.value.trim();
if (!phoneNumber) {
alert("कृपया अपना फोन नंबर दर्ज करें।");
return;
}
if (!phoneNumber.startsWith('+')) {
phoneNumber = '+91' + phoneNumber;
}
​const appVerifier = setupRecaptcha('recaptcha-container');
​auth.signInWithPhoneNumber(phoneNumber, appVerifier)
.then((result) => {
confirmationResult = result;
// ... (लाइन 71–77 स्क्रीनशॉट में ओवरले के नीचे छुपी हैं)
recaptchaVerifier = null;
}
});
}
​function verifyOTP() {
// ... (लाइन 85–132 और saveUserToFirestore स्क्रीनशॉट में दिखाई नहीं दे रही हैं)
throw error;
});
}
​// 5. Logout User
function logoutUser() {
auth.signOut()
.then(() => {
currentUser = null;
confirmationResult = null;
navigateTo('login-screen');
})
.catch((error) => {
console.error("Logout Error:", error);
alert("लॉगआउट करने में समस्या आई।");
});
}
​// 6. Delete Account (Firestore + Firebase Auth)
function deleteAccount() {
if (!confirm("क्या आप वाकई अपना खाता डिलीट करना चाहते हैं? यह क्रिया वापस नहीं ली जा सकती।")) {
return;
}
​const user = auth.currentUser || currentUser;
if (!user) {
alert("कोई सक्रिय उपयोगकर्ता नहीं मिला।");
return;
}
​// 1. Delete user document from Firestore
db.collection("users").doc(user.uid).delete()
.then(() => {
// 2. Delete Auth user
return user.delete();
})
.then(() => {
currentUser = null;
confirmationResult = null;
alert("आपका खाता डिलीट कर दिया गया है।");
navigateTo('login-screen');
})
.catch((error) => {
console.error("Account Deletion Error:", error);
if (error.code === 'auth/requires-recent-login') {
alert("सुरक्षा के लिए, कृपया खाता डिलीट करने से पहले दोबारा लॉगिन करें।");
logoutUser();
} else {
alert("खाता डिलीट करने में समस्या आई।");
}
});
}
​// 7. App Initialization & Event Listeners
document.addEventListener('DOMContentLoaded', () => {
console.log("IMPERIA Script Loaded");
// ... (लाइन 189–198 स्क्रीनशॉट में ओवरले के नीचे छुपी हैं)
​// Track real Firebase Auth state
auth.onAuthStateChanged((user) => {
if (user) {
currentUser = user;
// ... (लाइन 202 के बाद का हिस्सा स्क्रीनशॉट में दिखाई नहीं दे रहा है)
