'use strict';

(() => {
  const dialog = document.getElementById('share-dialog');
  const shareStatus = document.getElementById('share-status');
  const copyButton = document.getElementById('copy-link');
  const url = document.getElementById('share-url');
  let shareOpener;
  document.querySelectorAll('[data-share]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      shareOpener = button;
      copyButton.textContent = 'Copy link';
      shareStatus.textContent = '';
      dialog.showModal();
      document.getElementById('close-share').focus();
    });
  });
  document.getElementById('close-share').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not(:disabled), input, a[href]')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('close', () => shareOpener?.focus({ preventScroll: true }));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url.value);
      copyButton.textContent = 'Copied';
      shareStatus.textContent = 'Link copied. Thanks for sharing the idea.';
    } catch {
      url.focus();
      url.select();
      shareStatus.textContent = 'Copy the selected link with your device’s copy command.';
    }
  });
})();
