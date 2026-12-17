import { useRegisterSW } from 'virtual:pwa-register/react';

function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  if (!offlineReady && !needRefresh) {
    return null;
  }

  return (
    <aside className="reload-toast" role="status" aria-live="polite">
      <p>
        {offlineReady
          ? 'Nicer Prinking ist jetzt auch offline spielbereit.'
          : 'Ein neues Update für Nicer Prinking ist verfügbar!'}
      </p>
      <div className="reload-actions">
        {needRefresh && (
          <button
            type="button"
            className="reload-btn primary"
            onClick={() => updateServiceWorker(true)}
          >
            Neu laden
          </button>
        )}
        <button type="button" className="reload-btn ghost" onClick={close}>
          Schließen
        </button>
      </div>
    </aside>
  );
}

export default ReloadPrompt;
