const gallery = document.querySelector('#demo-window');
const groups = [...gallery.querySelectorAll('[data-group]')];
const videos = [...gallery.querySelectorAll('video')];
const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const videoCount = document.querySelector('#demo-count');

filters.hidden = false;
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    let count = 0;
    for (const group of groups) {
      group.hidden = selected !== 'all' && group.dataset.group !== selected;
      const groupVideos = group.querySelectorAll('video');
      if (group.hidden) {
        groupVideos.forEach(video => video.pause());
      } else {
        count += groupVideos.length;
      }
    }
    filterButtons.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    videoCount.textContent = `${count} videos`;
    gallery.scrollTop = 0;
  });
}

for (const video of videos) {
  video.addEventListener('play', () => {
    videos.filter(other => other !== video && !other.paused).forEach(other => other.pause());
  });
}

const copyButton = document.querySelector('#copy-citation');
const citation = document.querySelector('#bibtex');
const copyStatus = document.querySelector('#copy-status');
let copyTimer;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = 'Copied!';
    copyStatus.textContent = 'BibTeX copied to the clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Text selected';
    copyStatus.textContent = 'BibTeX selected. Use your copy shortcut to copy it.';
  }
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    copyButton.textContent = 'Copy BibTeX';
    copyStatus.textContent = '';
  }, 2400);
});
