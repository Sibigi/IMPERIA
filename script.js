// IMPERIA - Complete script.js (Active Firebase Auth, No Mock Stubs)

// Global State
let currentUser = null;
let confirmationResult = null;
let recaptchaVerifier = null;

// Ensure Firestore reference is available (assumes firebaseConfig is initialized in HTML)
const auth = firebase.auth();
const db = firebase.firestore();

// 1. Multi-Page Navigation
function navigateTo(screenId) {
  const screens = document.querySelectorAll('.screen, .page');
  screens.forEach((screen) =&gt; {
    screen.style.display = 'none';
    screen.classList.remove('active');
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.style.display = 'block';
    target.classList.add('active');
  } else {
    console.error("Screen not found:", screenId);
  }
}

// 2. reCAPTCHA Setup
function setupRecaptcha(containerId = 'recaptcha-container') {
  if (!recaptchaVerifier) {
    recaptchaVerifier = new firebase.auth.RecaptchaVerifier(containerId, {
      size: 'invisible',
      callback: () =&gt; {
        console.log("reCAPTCHA verified");
      },
      'expired-callback': () =&gt; {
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

// 3. Phone Auth: Send OTP &amp; Verify OTP
function sendOTP() {
  const phoneInput = document.getElementById('phone-number');
  if (!phoneInput) {
    alert("फोन नंबर इनपुट फील्ड नहीं मिला।");
    return;
  }

  let phoneNumber = phoneInput.value.trim();
  if (!phoneNumber) {
    alert("कृपया अपना फोन नंबर दर्ज करें।");
    return;
  }
  if (!phoneNumber.startsWith('+')) {
    phoneNumber = '+91' + phoneNumber;
  }

  const appVerifier = setupRecaptcha('recaptcha-container');

  auth.signInWithPhoneNumber(phoneNumber, appVerifier)
    .then((result) =&gt; {
      confirmationResult = result;
      alert("OTP सफलतापूर्वक भेज दिया गया है।");
      navigateTo('otp-screen');
    })
    .catch((error) =&gt; {
      console.error("SMS Send Error:", error);
      alert("OTP भेजने में समस्या आई: " + error.message);
      if (recaptchaVerifier) {
        recaptchaVerifier.clear();
        recaptchaVerifier = null;
      }
    });
}

function verifyOTP() {
  const otpInput = document.getElementById('otp-input');
  if (!otpInput) {
    alert("OTP इनपुट फील्ड नहीं मिला।");
    return;
  }

  const code = otpInput.value.trim();
  if (!code || code.length !== 6) {
    alert("कृपया सही 6 अंकों का OTP दर्ज करें।");
    return;
  }

  if (!confirmationResult) {
    alert("पहले OTP भेजें।");
    return;
  }

  confirmationResult.confirm(code)
    .then((result) =&gt; {
      currentUser = result.user;
      return saveUserToFirestore(currentUser);
    })
    .then(() =&gt; {
      alert("सत्यापन सफल!");
      navigateTo('home-screen');
    })
    .catch((error) =&gt; {
      console.error("OTP Verification Error:", error);
      alert("गलत OTP या सत्यापन में समस्या: " + error.message);
    });
}

// 4. Save User to Firestore
function saveUserToFirestore(user) {
  if (!user) return Promise.resolve();

  const userRef = db.collection("users").doc(user.uid);
  return userRef.set({
    uid: user.uid,
    phoneNumber: user.phoneNumber || "",
    lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true })
    .then(() =&gt; {
      console.log("User saved to Firestore:", user.uid);
    })
    .catch((error) =&gt; {
      console.error("Firestore Save Error:", error);
      throw error;
    });
}

// 5. Logout User
function logoutUser() {
  auth.signOut()
    .then(() =&gt; {
      currentUser = null;
      confirmationResult = null;
      navigateTo('login-screen');
    })
    .catch((error) =&gt; {
      console.error("Logout Error:", error);
      alert("लॉगआउट करने में समस्या आई।");
    });
}

// 6. Delete Account (Firestore + Firebase Auth)
function deleteAccount() {
  if (!confirm("क्या आप वाकई अपना खाता डिलीट करना चाहते हैं? यह क्रिया वापस नहीं ली जा सकती।")) {
    return;
  }

  const user = auth.currentUser || currentUser;
  if (!user) {
    alert("कोई सक्रिय उपयोगकर्ता नहीं मिला।");
    return;
  }

  // 1. Delete user document from Firestore
  db.collection("users").doc(user.uid).delete()
    .then(() =&gt; {
      // 2. Delete Auth user
      return user.delete();
    })
    .then(() =&gt; {
      currentUser = null;
      confirmationResult = null;
      alert("आपका खाता डिलीट कर दिया गया है।");
      navigateTo('login-screen');
    })
    .catch((error) =&gt; {
      console.error("Account Deletion Error:", error);
      if (error.code === 'auth/requires-recent-login') {
        alert("सुरक्षा के लिए, कृपया खाता डिलीट करने से पहले दोबारा लॉगिन करें।");
        logoutUser();
      } else {
        alert("खाता डिलीट करने में समस्या आई।");
      }
    });
}

// 7. App Initialization &amp; Event Listeners
document.addEventListener('DOMContentLoaded', () =&gt; {
  console.log("IMPERIA Script Loaded");

  // Ensure remove() functionality works safely across browsers
  if (!('remove' in Element.prototype)) {
    Element.prototype.remove = function() {
      if (this.parentNode) {
        this.parentNode.removeChild(this);
      }
    };
  }

  // Track real Firebase Auth state
  auth.onAuthStateChanged((user) =&gt; {
    if (user) {
      currentUser = user;
      console.log("Active user:", user.uid);
      navigateTo('home-screen');
    } else {
      currentUser = null;
      navigateTo('login-screen');
    }
  });
});
