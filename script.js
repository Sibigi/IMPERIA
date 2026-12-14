document.addEventListener('DOMContentLoaded', () => {
    const encryptedGroupsBtn = document.getElementById('encrypted-groups-btn');
    const personalFeedBtn = document.getElementById('personal-feed-btn');
    const feedContent = document.getElementById('feed-content');

    const renderEncryptedGroups = () => {
        feedContent.innerHTML = '<h2>Encrypted Groups</h2><p>Here you can create and manage your end-to-end encrypted communication groups securely.</p>';
    };

    const renderPersonalFeed = () => {
        feedContent.innerHTML = '<h2>Personal Feed</h2><p>Your secure personal feed updates will appear here.</p>';
    };

    if (encryptedGroupsBtn) {
        encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
    }
    if (personalFeedBtn) {
        personalFeedBtn.addEventListener('click', renderPersonalFeed);
    }

    renderEncryptedGroups();
});
