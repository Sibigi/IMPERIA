const userRole = 'company';

async function fetchLiveNews() {
  const url = 'https://newsapi.org/v2/top-headlines?country=in&category=technology&pageSize=5&apiKey=d4a3e907d9ed41e7851dd3217d5123df';
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.articles) {
      const tickerText = data.articles.map(article => article.title).join(' | ');
      const ticker = document.getElementById('news-ticker');
      if (ticker) ticker.innerText = tickerText;
    }
  } catch (error) {
    console.error('Error fetching news:', error);
  }
}

const groups = [
  { name: 'Security Audit', members: '2000 million members' },
  { name: 'Privacy Circle', members: '5000 million members' }
];

const posts = [
  { author: 'Sibigi mani nair', content: 'Security audit passed.' },
  { author: 'Priyanka nair', content: 'Loving the new privacy controls.' }
];

document.addEventListener('DOMContentLoaded', () => {
  fetchLiveNews();
  const encryptedGroupsBtn = document.getElementById('encryptedGroupsBtn');
  const personalFeedBtn = document.getElementById('personalFeedBtn');
  const feedContent = document.getElementById('feedContent');

  const renderEncryptedGroups = () => {
    const groupsHTML = groups.map(group => `
      <div class="group-item">
        <strong>${group.name}</strong>
        <p>${group.members}</p>
      </div>`).join('');

    feedContent.innerHTML = `
      <div class="content-box">
        <h2>Encrypted Groups</h2>
        ${groupsHTML}
      </div>`;
  };

  const renderPersonalFeed = () => {
    const postsHTML = posts.map(post => `
      <div class="post">
        <strong>${post.author}</strong>
        <p>${post.content}</p>
      </div>`).join('');

    feedContent.innerHTML = `
      <div class="content-box">
        <h2>Personal Feed</h2>
        <div class="posts-list">${postsHTML}</div>
      </div>`;
  };

  if (encryptedGroupsBtn) {
    encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
  }

  if (personalFeedBtn) {
    personalFeedBtn.addEventListener('click', renderPersonalFeed);
  }

  renderPersonalFeed();
});

const followCompany = () => {
  localStorage.setItem('companyFollowed', 'true');
};
