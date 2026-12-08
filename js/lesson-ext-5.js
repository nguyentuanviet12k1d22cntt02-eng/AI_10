// Interactive 2-tab preview switcher for Extended Chapter 5 (Gamma Workflow vs Slide Quality)
(function () {
  const root = document.querySelector('[data-c5-preview]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[data-c5-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-c5-panel]'));

  function activate(id) {
    tabs.forEach((btn) => {
      const isMatch = btn.dataset.c5Tab === id;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      const isMatch = panel.dataset.c5Panel === id;
      panel.hidden = !isMatch;
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.dataset.c5Tab));
  });

  activate('workflow');
})();
