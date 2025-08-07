const input = document.getElementById('block-input');
const addBtn = document.getElementById('add-btn');
const listDiv = document.getElementById('block-list');

function renderList(words) {
  listDiv.innerHTML = '';
  words.forEach((word, idx) => {
    const div = document.createElement('div');
    div.className = 'block-item';
    div.innerHTML = `<span>${word}</span><span class="remove-btn" data-idx="${idx}">×</span>`;
    listDiv.appendChild(div);
  });
}

function loadList() {
  chrome.storage.local.get({blockWords: []}, ({blockWords}) => {
    renderList(blockWords);
  });
}

addBtn.onclick = () => {
  const word = input.value.trim();
  if (!word) return;
  chrome.storage.local.get({blockWords: []}, ({blockWords}) => {
    if (!blockWords.includes(word)) {
      blockWords.push(word);
      chrome.storage.local.set({blockWords}, loadList);
    }
    input.value = '';
  });
};

listDiv.onclick = (e) => {
  if (e.target.classList.contains('remove-btn')) {
    const idx = +e.target.dataset.idx;
    chrome.storage.local.get({blockWords: []}, ({blockWords}) => {
      blockWords.splice(idx, 1);
      chrome.storage.local.set({blockWords}, loadList);
    });
  }
};

loadList();
