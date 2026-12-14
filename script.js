document.addEventListener('DOMContentLoaded', () => {
  const encryptedGroupsBtn = document.getElementById('encryptedGroupsBtn');
  const personalFeedBtn = document.getElementById('personalFeedBtn');
  const feedContent = document.getElementById('feedContent');

  const posts = [
    { author: 'Aman', content: 'Security audit passed.' },
    { author: 'Priya', content: 'Loving the new interface.' }
  ];

  const renderEncryptedGroups = () => {
    feedContent.innerHTML = `
      <div class="content-box">
        <h2>Encrypted Groups</h2>
        <p>Your private circles are protected.</p>
      </div>
    `;
  };

  const renderPersonalFeed = () => {
    const postsHTML = posts.map(post => `
      <div class="post">
        <strong>${post.author}</strong>
        <p>${post.content}</p>
      </div>
    `).join('');

    feedContent.innerHTML = `
      <div class="feed-box">
        <h2>Personal Feed</h2>
        ${postsHTML}
      </div>
    `;
  };

  if (encryptedGroupsBtn) {
    encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
  }

  if (personalFeedBtn) {
    personalFeedBtn.addEventListener('click', renderPersonalFeed);
  }

  renderPersonalFeed();
});
