// Progressive enhancement for the official site and study app.
(() => {
  'use strict';

  const notebookKey = 'tempo-de-deus-notebook-v1';
  // Bible translations are registered separately with language, version, source and license metadata.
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


  // Local study notebook: notes and checklist remain on this device.
  const question = document.getElementById('research-question');
  const dimension = document.getElementById('research-dimension');
  const saveButton = document.getElementById('save-research');
  const saveStatus = document.getElementById('save-status');
  const checkStatus = document.getElementById('check-status');
  const checks = [...document.querySelectorAll('[data-check]')];
  let notebook = {};
  try { notebook = JSON.parse(localStorage.getItem(notebookKey) || '{}'); }
  catch (error) { console.warn('Não foi possível ler o caderno local:', error); }
  if (question) question.value = typeof notebook.question === 'string' ? notebook.question : '';
  if (dimension && typeof notebook.dimension === 'string') dimension.value = notebook.dimension;
  checks.forEach(input => { input.checked = notebook.checks?.[input.dataset.check] === true; });
  const saveNotebook = () => {
    const data = { question: question?.value || '', dimension: dimension?.value || 'teologica',
      checks: Object.fromEntries(checks.map(input => [input.dataset.check, input.checked])) };
    try { localStorage.setItem(notebookKey, JSON.stringify(data)); return true; }
    catch (error) { console.warn('Não foi possível salvar o caderno local:', error); return false; }
  };
  const saveNotebookAutomatically = () => {
    const saved = saveNotebook();
    if (saveStatus) saveStatus.textContent = saved
      ? 'Alterações salvas automaticamente neste dispositivo.'
      : 'Não foi possível salvar automaticamente. Verifique as permissões de armazenamento.';
  };
  question?.addEventListener('input', saveNotebookAutomatically);
  dimension?.addEventListener('change', saveNotebookAutomatically);
  saveButton?.addEventListener('click', () => {
    const saved = saveNotebook();
    if (saveStatus) saveStatus.textContent = saved ? 'Anotação salva neste dispositivo.' : 'Não foi possível salvar. Verifique as permissões de armazenamento.';
  });
  checks.forEach(input => input.addEventListener('change', () => {
    const saved = saveNotebook();
    if (checkStatus) checkStatus.textContent = saved ? 'Checklist atualizado neste dispositivo.' : 'Não foi possível salvar o progresso local.';
  }));

  // PWA installation: native prompt when available, clear platform guidance otherwise.
  const installButton = document.getElementById('install-app');
  const installStatus = document.getElementById('install-status');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && installStatus) installStatus.textContent = 'O aplicativo já está instalado neste dispositivo.';
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installButton) installButton.hidden = false;
    if (installStatus) installStatus.textContent = 'Aplicativo pronto para instalação. Toque no botão acima.';
  });
  installButton?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      const ua = navigator.userAgent || '';
      const isIOS = /iphone|ipad|ipod/i.test(ua);
      const isAndroid = /android/i.test(ua);
      if (installStatus) {
        installStatus.textContent = isIOS
          ? 'No Safari: toque em Compartilhar e escolha “Adicionar à Tela de Início”.'
          : isAndroid
            ? 'No Chrome: abra o menu ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”.'
            : 'No Chrome ou Edge: procure “Instalar” no menu do navegador ou na barra de endereço.';
      }
      document.querySelector('.install-help')?.setAttribute('open', '');
      return;
    }
    installButton.disabled = true;
    try {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (installStatus) installStatus.textContent = choice?.outcome === 'accepted'
        ? 'Instalação aceita. Procure o aplicativo na tela inicial.'
        : 'Instalação não concluída. Você pode tentar novamente pelo menu do navegador.';
    } catch (error) {
      console.warn('A instalação não foi concluída:', error);
      if (installStatus) installStatus.textContent = 'Não foi possível abrir a instalação. Use as instruções manuais.';
    } finally {
      deferredInstallPrompt = null;
      installButton.disabled = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    const button = document.getElementById('install-app');
    if (button) { button.textContent = 'Aplicativo instalado'; button.disabled = true; }
    const status = document.getElementById('install-status');
    if (status) status.textContent = 'O aplicativo foi instalado neste dispositivo.';
  });
})();
