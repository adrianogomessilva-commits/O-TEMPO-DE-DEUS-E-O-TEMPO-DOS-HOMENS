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
  let storedNotebook = {};
  try {
    const parsed = JSON.parse(localStorage.getItem(notebookKey) || '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) storedNotebook = parsed;
  } catch (error) { console.warn('Não foi possível ler o caderno local:', error); }
  const allowedDimensions = new Set(['teologica', 'filosofica', 'matematica', 'interdisciplinar']);
  const storedChecks = storedNotebook.checks && typeof storedNotebook.checks === 'object' && !Array.isArray(storedNotebook.checks)
    ? storedNotebook.checks : {};
  const notebook = {
    question: typeof storedNotebook.question === 'string' ? storedNotebook.question.slice(0, 10000) : '',
    dimension: allowedDimensions.has(storedNotebook.dimension) ? storedNotebook.dimension : 'teologica',
    checks: Object.fromEntries(checks.map(input => [input.dataset.check, storedChecks[input.dataset.check] === true]))
  };
  if (question) question.value = notebook.question;
  if (dimension) dimension.value = notebook.dimension;
  checks.forEach(input => { input.checked = notebook.checks[input.dataset.check]; });
  const saveNotebook = () => {
    const data = { question: question?.value || '', dimension: dimension?.value || 'teologica',
      checks: Object.fromEntries(checks.map(input => [input.dataset.check, input.checked])) };
    try { localStorage.setItem(notebookKey, JSON.stringify(data)); return true; }
    catch (error) { console.warn('Não foi possível salvar o caderno local:', error); return false; }
  };
  const saveNotebookAutomatically = () => {
    // Save on every edit, but do not announce every keystroke to screen readers.
    // The explicit save button and storage failures still provide clear feedback.
    const saved = saveNotebook();
    if (!saved && saveStatus) {
      saveStatus.textContent = 'Não foi possível salvar automaticamente. Verifique as permissões de armazenamento.';
    }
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

  // Read-only Bible edition catalog: metadata only; never fabricate or display verses.
  const translationSelect = document.getElementById('bible-translation');
  const catalogStatus = document.getElementById('bible-catalog-status');
  const translationDetails = document.getElementById('translation-details');
  const renderTranslationDetails = item => {
    if (!translationDetails || !item) return;
    const license = item.license?.name || 'Licença não informada';
    const source = item.source?.distribution || item.source?.project || '';
    const basis = item.newTestamentTextualBasis || item.edition || 'Base textual não informada';
    translationDetails.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = item.name + ' — ' + (item.edition || basis);
    const basisLine = document.createElement('p');
    basisLine.textContent = 'Base textual: ' + basis;
    const licenseLine = document.createElement('p');
    licenseLine.textContent = 'Licença: ' + license;
    const stateLine = document.createElement('p');
    stateLine.textContent = item.id === 'blivre-ptbr-tr'
      ? 'Texto original F4 disponível em fonte oficial fixada por commit e carregado sob demanda. A comparação independente confirmou os limites finais dos 1.189 capítulos; ainda há investigação de lacunas internas, revisão editorial e importação integral pendentes. O resultado não certifica todo o texto.'
      : item.importStatus === 'imported-and-verified'
        ? 'Corpus importado; a validação de leitura deve ser confirmada separadamente.'
        : 'Metadados cadastrados. Texto integral desta variante ainda não está conectado ao leitor.';
    translationDetails.append(heading, basisLine, licenseLine, stateLine);
    if (source) {
      const link = document.createElement('a');
      link.href = source;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Consultar origem da edição';
      translationDetails.append(link);
    }
  };
  if (translationSelect) {
    fetch('./bible/catalog.json')
      .then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(catalog => {
        if (!Array.isArray(catalog.translations) || catalog.translations.length === 0) {
          throw new Error('Catálogo sem edições cadastradas');
        }
        translationSelect.replaceChildren();
        catalog.translations.forEach(item => {
          const option = document.createElement('option');
          option.value = item.id;
          option.textContent = item.name + ' — ' + (item.edition || item.newTestamentTextualBasis || item.id);
          translationSelect.append(option);
        });
        translationSelect.disabled = false;
        const selected = catalog.translations[0];
        translationSelect.value = selected.id;
        renderTranslationDetails(selected);
        window.dispatchEvent(new Event('bible:catalog-ready'));
        if (catalogStatus) catalogStatus.textContent = catalog.translations.length + ' edição(ões) cadastrada(s). O catálogo não contém o texto bíblico.';
        translationSelect.addEventListener('change', () => {
          const item = catalog.translations.find(entry => entry.id === translationSelect.value);
          renderTranslationDetails(item);
        });
      })
      .catch(error => {
        console.warn('Não foi possível carregar o catálogo bíblico:', error);
        translationSelect.disabled = true;
        if (catalogStatus) catalogStatus.textContent = 'Não foi possível carregar o catálogo. Tente novamente quando estiver online.';
        if (translationDetails) translationDetails.textContent = 'Informações das edições indisponíveis no momento.';
      });
  }

  // Connectivity status is informational; browser online state does not prove internet reachability.
  const connectionStatus = document.getElementById('connection-status');
  const updateConnectionStatus = () => {
    if (!connectionStatus) return;
    if (navigator.onLine) {
      connectionStatus.textContent = 'O navegador informa que há conexão. A disponibilidade de cada fonte externa ainda depende do serviço.';
      connectionStatus.dataset.connection = 'online';
    } else {
      connectionStatus.textContent = 'Você está offline. O catálogo e os arquivos básicos podem estar no cache; os livros bíblicos já baixados neste dispositivo continuam disponíveis.';
      connectionStatus.dataset.connection = 'offline';
    }
  };
  window.addEventListener('online', updateConnectionStatus);
  window.addEventListener('offline', updateConnectionStatus);
  updateConnectionStatus();

  // PWA installation: HTTPS preview is eligible to be evaluated; browser criteria still apply.
  const installButton = document.getElementById('install-app');
  const installStatus = document.getElementById('install-status');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && installStatus) {
    installStatus.textContent = 'O aplicativo já está instalado neste dispositivo.';
  } else if (installStatus && location.protocol === 'https:') {
    installStatus.textContent = 'Este preview já usa HTTPS. A instalação depende dos requisitos do navegador e pode ser oferecida pelo menu ou pelo botão quando o navegador liberar a opção.';
  }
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
