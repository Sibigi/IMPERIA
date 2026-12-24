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

    // Trigger OTP simulation/sending
    if (confirm('क्या आप ' + phone + ' पर ओटीपी भेजना चाहते हैं?')) {
      alert('ओटीपी भेज दिया गया है!');
      const otp = prompt('कृपया प्राप्त 4 अंकों का ओटीपी दर्ज करें:');
      if (otp && otp.length === 4) {
        if (username) {
          document.getElementById('displayName').textContent—
