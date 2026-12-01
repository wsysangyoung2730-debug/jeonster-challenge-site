(() => {
  const dialog = document.querySelector('#video-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('#video-dialog-title');
  const player = dialog.querySelector('.video-player');
  const external = dialog.querySelector('.video-external');
  let opener;

  for (const link of document.querySelectorAll('.video-poster')) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.closest('article').querySelector('h3').textContent;
      external.href = link.href;

      const iframe = document.createElement('iframe');
      iframe.title = title.textContent;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.videoId +
        '?autoplay=1&playsinline=1&hl=' + document.documentElement.lang;
      player.replaceChildren(iframe);
      dialog.showModal();
    });
  }

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();
