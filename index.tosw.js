
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW failed', err));
      });
    }


    // Installation
    const debugMode = false;
    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = 'block';

      installBtn.addEventListener('click', () => {
        if (!debugMode) {
          installBtn.style.display = 'none';
        }
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          const message = choiceResult.outcome === 'accepted'
          ? 'L\'utilisateur a accepté l\'installation': 'L\'utilisateur a refusé l\'installation';

          if (debugMode) {
            alert(message);
          } else {
            console.log(message);
          }
          deferredPrompt = null;
        });
      });
    });

    window.addEventListener('appinstalled', () => {
      if (!debugMode) {
        installBtn.style.display = 'none';
      }

      const successMsg = 'PWA installée avec succès';
      if (debugMode) {
        alert(successMsg);
      } else {
        console.log(successMsg);
      }
    });
