function hideBlockedCells(blockWords) {
  const cells = document.querySelectorAll('.cell.item');
  cells.forEach(cell => {
    const title = cell.querySelector('.item_title')?.innerText || '';
    const info = cell.querySelector('.topic_info')?.innerText || '';
    if (blockWords.some(word => title.includes(word) || info.includes(word))) {
      cell.style.display = 'none';
    }
  });
}

function runBlocker() {
  chrome.storage.local.get({blockWords: []}, ({blockWords}) => {
    hideBlockedCells(blockWords);
  });
}

runBlocker();

// 监听存储变化，实时更新
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.blockWords) {
    runBlocker();
  }
});
