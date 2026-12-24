let isSignupMode = false;
let isAuthenticated = false;

function toggleAuthMode() {
  isSignupMode = !isSignupMode;
  document.getElementById('login-form').classList.toggle('hidden', isSignupMode);
  document.getElementById('signup-form').classList.toggle('hidden', !isSignupMode);
  document.getElementById('authSubtitle').textContent = isSignupMode
    ? 'Create a new account to join IMPERIA.'
    : 'Welcome to IMPERIA. Please log in to continue.';
  document.getElementById('switchBtn').textContent = isSignupMode
    ? 'Already have an account? Log In'
    : "Don't have an account? Sign Up";
}

function handleAuth(event, type) {
  event.preventDefault();
  if (type === 'signup') {
    const username = document.getElementById('signup-username').value.trim();
    const aadhaar = document.getElementById('signup-aadhaar').value.trim();
    const phone = document.getElementById('signup-phone').value.trim();
    const email = document.getElementById('signup-email').value.trim();

    // Validate Aadhaar (12 digits)
    if (!/^d{12}$/.test(aadhaar)) {
      alert('कृपया 12 अंकों का वैध आधार नंबर दर्ज करें।');
      return;
    }
const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { 'size': 'invisible' });

signInWithPhoneNumber(auth, phone, recaptchaVerifier)
  .then((confirmationResult) => {
    // ओटीपी मिलने पर इसे चलाएँ:
    // return confirmationResult.confirm(code);
  })
  .catch((error) => {
    // एरर हैंडलिंग
  });
const code = prompt('OTP डालें:'); confirmationResult.confirm(code); 
