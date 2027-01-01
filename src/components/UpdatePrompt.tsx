import { useRegisterSW } from 'virtual:pwa-register/react';

export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh) {
    return null;
  }

  return (
    <aside className="update-prompt" role="status" aria-live="polite">
      <p>Nova versão disponível.</p>
      <div className="update-prompt-actions">
        <button
          type="button"
          className="button button-primary"
          onClick={() => {
            void updateServiceWorker(true);
          }}
        >
          Atualizar agora
        </button>
        <button type="button" className="button" onClick={() => setNeedRefresh(false)}>
          Depois
        </button>
      </div>
    </aside>
  );
}
