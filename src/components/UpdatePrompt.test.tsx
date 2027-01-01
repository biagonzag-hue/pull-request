import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { UpdatePrompt } from './UpdatePrompt';

const mocks = vi.hoisted(() => ({
  updateServiceWorker: vi.fn().mockResolvedValue(undefined),
  setNeedRefresh: vi.fn(),
}));

vi.mock('virtual:pwa-register/react', () => ({
  useRegisterSW: () => ({
    needRefresh: [true, mocks.setNeedRefresh],
    offlineReady: [false, vi.fn()],
    updateServiceWorker: mocks.updateServiceWorker,
  }),
}));

describe('UpdatePrompt', () => {
  it('avisa quando há nova versão e atualiza ao confirmar', async () => {
    const user = userEvent.setup();
    render(<UpdatePrompt />);

    expect(screen.getByText('Nova versão disponível.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Atualizar agora' }));
    expect(mocks.updateServiceWorker).toHaveBeenCalledWith(true);
  });

  it('fecha o aviso ao escolher depois', async () => {
    const user = userEvent.setup();
    render(<UpdatePrompt />);

    await user.click(screen.getByRole('button', { name: 'Depois' }));
    expect(mocks.setNeedRefresh).toHaveBeenCalledWith(false);
  });
});
