document.addEventListener('DOMContentLoaded', () => {
const encryptedGroupsBtn = document.getElementById('encryptedGroupsBtn');
const personalFeedBtn = document.getElementById('personalFeedBtn');
const feedContent = document.getElementById('feedContent');
​const groups = [
{ name: 'Security Audit', members: '2000 million members' },
{ name: 'Privacy Circle', members: '5000 million members' }
];
​const posts = [
{ author: 'Sibigi, content: 'Security audit passed.' },
{ author: 'Priyanka, content: 'Loving the new privacy controls.' }
];
​const renderEncryptedGroups = () => {
const groupsHTML = groups.map(group =>  <div class="group-item"> <strong>${group.name}</strong> <p>${group.members}</p> </div>
).join('');
​feedContent.innerHTML =  <div class="content-box"> <h2>Encrypted Groups</h2> ${groupsHTML} <div class="share-form"> <input type="text" id="groupMessageInput" placeholder="Share a message with the group..."> <button id="sendGroupMsgBtn">Send</button> </div> </div>;
};
​const renderPersonalFeed = () => {
const postsHTML = posts.map(post =>  <div class="post"> <strong>${post.author}</strong> <p>${post.content}</p> </div>
).join('');
​feedContent.innerHTML =  <div class="feed-box"> <h2>Personal Feed</h2> ${postsHTML} </div>;
};
​if (encryptedGroupsBtn) {
encryptedGroupsBtn.addEventListener('click', renderEncryptedGroups);
}
​if (personalFeedBtn) {
personalFeedBtn.addEventListener('click', renderPersonalFeed);
}
​renderPersonalFeed();
});
