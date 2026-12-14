document.addEventListener('DOMContentLoaded', () => {
    const encryptedGroupsBtn = document.querySelector('button:nth-child(1)');
    const personalFeedBtn = document.querySelector('button:nth-child(2)');

    const feedTitle = document.querySelector('#feed-area h1');

    encryptedGroupsBtn.addEventListener('click', () => {
        feedTitle.innerText = 'Encrypted Groups';
        // यहाँ एन्क्रिप्टेड ग्रुप्स की लिस्ट लोड करने का लॉजिक आएगा
    });

    personalFeedBtn.addEventListener('click', () => {
        feedTitle.innerText = 'Personal Feed';
        // यहाँ पर्सनल फ़ीड लोड करने का लॉजिक आएगा
    });
});
