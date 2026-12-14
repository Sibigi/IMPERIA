document.addEventListener('DOMContentLoaded', () => {
  const encryptedGroupsBtn = document.getElementById('encryptedGroupsBtn');
  const personalFeedBtn = document.getElementById('personalFeedBtn');
  const feedContent = document.getElementById('feedContent');

  const renderEncryptedGroups = () => {
    feedContent.innerHTML = `<div class="content-section">
      <h2>Encrypted Groups</h2>
      <p>Your private circles are protected with end-to-end encryption.</p>
    </div>`;
  };

  const renderPersonalFeed = () => {
    feedContent.innerHTML = `<div class="content-section">
      <h2>Personal Feed</h2>
      <div class="post">
        <p>Welcome to your encrypted feed. More updates coming soon.</p>
      </div>
    </div>`;
  };

  if (encryptedGroupsBtn) {
    encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
  }
  if (personalFeedBtn) {
    personalFeedBtn.addEventListener('click', renderPersonalFeed);
  }

  // Initial render
  renderPersonalFeed();
});
