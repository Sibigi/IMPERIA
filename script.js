document.addEventListener('DOMContentLoaded', () => {
    const biometricBtn = document.getElementById('biometric-btn');

    const loginBtn = document.getElementById('login-btn');


    biometricBtn.addEventListener('click', () => {
        alert('Biometric scan simulated. Proceeding...');
    });

    loginBtn.addEventListener('click', () => {
        const userId = document.getElementById('user-id').value.trim();


        if (!userId) {
            alert('Please enter your ID or Phone Number.');
            return;
        }

        alert(`Verifying ${userId}...`);
    });
});
