const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[data-card-path]'));
const pathname = () => window.location.pathname.replace(/\/$/, '') || '/';
const initialDialog = dialogs.find(dialog => dialog.dataset.cardPath === pathname());
const listingPath = initialDialog
  ? initialDialog.dataset.cardPath!.slice(0, initialDialog.dataset.cardPath!.lastIndexOf('/')) || '/'
  : pathname();

function navigate(path: string) {
  const url = new URL(window.location.href);
  url.pathname = path;
  window.history.pushState(null, '', url);
}

function syncDialogs() {
  dialogs.forEach(dialog => {
    if (dialog.dataset.cardPath === pathname()) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  });
  document.documentElement.classList.toggle('modal-open', dialogs.some(dialog => dialog.open));
}

document.querySelectorAll<HTMLButtonElement>('[data-card-modal]').forEach(button => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.cardModal!) as HTMLDialogElement;
    navigate(dialog.dataset.cardPath!);
    syncDialogs();
  });
});

dialogs.forEach(dialog => {
  // Also handles Escape and clicking outside the dialog.
  dialog.addEventListener('close', () => {
    if (!dialog.open && pathname() === dialog.dataset.cardPath) navigate(listingPath);
    document.documentElement.classList.toggle('modal-open', dialogs.some(dialog => dialog.open));
  });
});

window.addEventListener('popstate', syncDialogs);
syncDialogs();
