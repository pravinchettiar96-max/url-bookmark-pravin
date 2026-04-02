const form = document.getElementById('bookmark-form');
const titleInput = document.getElementById('title');
const urlInput = document.getElementById('url');
const descInput = document.getElementById('description');
const bookmarkList = document.getElementById('bookmark-list');
const searchInput = document.getElementById('search');

// Load bookmarks from localStorage
function getBookmarks() {
  return JSON.parse(localStorage.getItem('bookmarks') || '[]');
}

function saveBookmarks(bookmarks) {
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function renderBookmarks(filter = '') {
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter(b =>
    b.title.toLowerCase().includes(filter.toLowerCase()) ||
    b.url.toLowerCase().includes(filter.toLowerCase()) ||
    b.description.toLowerCase().includes(filter.toLowerCase())
  );

  bookmarkList.innerHTML = '';

  if (filtered.length === 0) {
    bookmarkList.innerHTML = '<p class="empty-msg">No bookmarks found.</p>';
    return;
  }

  filtered.forEach((bookmark) => {
    const li = document.createElement('li');
    li.className = 'bookmark-item';
    li.innerHTML = `
      <div class="bookmark-info">
        <h3 title="${escapeHtml(bookmark.title)}">${escapeHtml(bookmark.title)}</h3>
        <a href="${escapeHtml(bookmark.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(bookmark.url)}</a>
        ${bookmark.description ? `<p>${escapeHtml(bookmark.description)}</p>` : ''}
      </div>
      <div class="bookmark-actions">
        <button class="btn-delete" data-id="${bookmark.id}" aria-label="Delete bookmark">Delete</button>
      </div>
    `;
    bookmarkList.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bookmarks = getBookmarks();
  const newBookmark = {
    id: Date.now().toString(),
    title: titleInput.value.trim(),
    url: urlInput.value.trim(),
    description: descInput.value.trim(),
    createdAt: new Date().toISOString()
  };
  bookmarks.unshift(newBookmark);
  saveBookmarks(bookmarks);
  renderBookmarks(searchInput.value);
  form.reset();
});

bookmarkList.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-delete')) {
    const id = e.target.dataset.id;
    const bookmarks = getBookmarks().filter(b => b.id !== id);
    saveBookmarks(bookmarks);
    renderBookmarks(searchInput.value);
  }
});

searchInput.addEventListener('input', () => {
  renderBookmarks(searchInput.value);
});

// Initial render
renderBookmarks();
