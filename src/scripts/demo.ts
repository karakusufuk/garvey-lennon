// Demo actions: phone, email and Google Maps links do nothing on this concept site (no message, never dials).
// The links stay real in the markup; a single document-level listener cancels them, including ones drawn by script.
export function initDemo(): void {
  document.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (t.closest('a[href^="tel:"],a[href^="mailto:"],[data-action]')) e.preventDefault();
  });
}
