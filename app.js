// Progressive enhancement for the official site and study app.
(() => {
  'use strict';

  const installKey = 'tempo-de-deus-install-dismissed';
  let deferredInstallPrompt = null;

  // Register the offline shell only on a secure origin or localhost.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .catch(error => console.warn('Não foi possível ativar o modo offline:', error));
    }, { once: true });
  }

  // Keep in-page navigation usable with keyboard and assistive technology.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.getElementById(decodeURIComponent(id.slice(1)));
      if (target) target.setAttribute('tabindex', '-1');
    });
  });

  // Offer installation when the browser supports the PWA install prompt.
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (localStorage.getItem(installKey) === '1') return;

    let button = document.getElementById('install-app');
    if (!button) {
      button = document.createElement('button');
      button.id = 'install-app';
      button.type = 'button';
      button.className = 'install-button';
      button.textContent = 'Instalar aplicativo';
      button.setAttribute('aria-label', 'Instalar aplicativo O Tempo de Deus e o Tempo dos Homens');
      document.querySelector('.topbar')?.append(button);
    }
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      button.disabled = true;
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === 'accepted') button.textContent = 'Aplicativo instalado';
        else button.disabled = false;
      } catch (error) {
        console.warn('A instalação não foi concluída:', error);
        button.disabled = false;
      } finally {
        deferredInstallPrompt = null;
      }
    }, { once: true });
  });

  window.addEventListener('appinstalled', () => {
    const button = document.getElementById('install-app');
    if (button) {
      button.textContent = 'Aplicativo instalado';
      button.disabled = true;
    }
  });
})();
