// Interactive 2-output preview switcher for Extended Chapter 4 (HTML Report vs Multi-sheet Excel)
(function () {
  const root = document.querySelector('[data-c4-preview]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[data-c4-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-c4-panel]'));

  function activate(id) {
    tabs.forEach((btn) => {
      const isMatch = btn.dataset.c4Tab === id;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      const isMatch = panel.dataset.c4Panel === id;
      panel.hidden = !isMatch;
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.dataset.c4Tab));
  });

  activate('html');
})();
