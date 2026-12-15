const userRole = 'company';
document.addEventListener('DOMContentLoaded', () => {
  fetchLiveNews();

});
document.addEventListener('DOMContentLoaded', () => {
  const encryptedGroupsBtn = document.getElementById('encryptedGroupsBtn');
 encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
  personalFeedBtn.addEventListener('click', renderPersonalFeed); 
  const personalFeedBtn = document.getElementById('personalFeedBtn');
  const feedContent = document.getElementById('feedContent');
  const groups =
    { name: 'Security Audit', members: '2000 million members' },
    { name: 'Privacy Circle', members: '5000 million members' }
  ];

  const posts = [
    { author: 'Sibigi mani nair', content: 'Security audit passed.' },
    { author: 'Priyanka nair', content: 'Loving the new privacy settings.' }
  ];

  const renderEncryptedGroups = () => {
    const groupsHTML = groups.map(group => `
      <div class="group-box">
        <h3>${group.name}</h3>
        <p>${group.members}</p>
      </div>
    `).join('');

    feedContent.innerHTML = `
      <div class="content-box">
        <h2>Encrypted Groups</h2>
        <div class="groups-list">${groupsHTML}</div>
        <div class="share-form">
          <input type="text" id="groupMessage" placeholder="Share a message to the group...">
          <button onclick="alert('Message shared!')">Send</button>
        </div>
      </div>
    `;
  };

  const renderPersonalFeed = () => {
    const postsHTML = posts.map(post => `
      <div class="feed-box">
        <h3>${post.author}</h3>
        <p>${post.content}</p>
      </div>
    `).join('');

    feedContent.innerHTML = `
      <div class="content-box">
        <h2>Personal Feed</h2>
        <div class="posts-list">${postsHTML}</div>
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
followCompany = () => { localStorage.setItem('companyFollowed', 'true'); renderPersonalFeed(); };
