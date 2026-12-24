let isauthenticated = false;

function toggleAuthMode() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const authGroup = document.getElementById('auth-group');
  const switchBtn = document.getElementById('switchBtn');
  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');

  loginForm.classList.toggle('hidden');
  signupForm.classList.toggle('hidden');

  if (signupForm.classList.contains('hidden')) {
    authGroup.classList.remove('hidden');
    title.textContent = 'Welcome back';
    subtitle.textContent = 'Please log in to continue';
    switchBtn.textContent = "Don't have an account? Sign Up";
  } else {
    authGroup.classList.add('hidden');
    title.textContent = 'Create an account to join IMPERIA';
    subtitle.textContent = 'Please fill in the details';
    switchBtn.textContent = 'Already have an account? Log in';
  }
}

// Initialize Recaptcha for Phone Auth
window.recaptchaVerifier = null;
function setupRecaptcha() {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
      'size': 'invisible',
      'callback': (response) => {
        // Recaptcha solved - allow user to submit phone number for SMS
      }
    });
  }
}

// Send OTP via Firebase
 Auth
function sendOTP() {
  setupRecaptcha();
  const phoneInput = document.getElementById('signup-phone').value.trim();
  if (!phoneInput) {
    alert("Please enter a 10-digit mobile number.");
    return;
  }

  const phoneNumber = phoneInput.startsWith('+') ? phoneInput : '+91' + phoneNumber; // Assuming India by default

  firebase.auth().signInWithPhoneNumber(phoneNumber, window.recaptchaVerifier)
    .then((confirmationResult) => {
      window.confirmationResult = confirmationResult;
      document.getElementById('otp-section').classList.remove('hidden');
      document.querySelector('button[onclick="sendOTP()"]').style.display = 'none';
      document.getElementById('otp-status').textContent = 'OTP sent! Please enter the 6-digit code.';
    }).catch((error) => {
      alert("Error sending OTP: " + error.message);
      console.error(error);
    });
}

// Verify OTP & complete Signup
function verifyOTP() {
  const code = दस्तावेज़ में '7708' आखिरी चार—
