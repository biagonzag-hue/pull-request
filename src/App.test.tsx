import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('mostra a tela inicial em pt-BR com instruções de instalação', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Pull Request' })).toBeInTheDocument();
    expect(screen.getByText('Adicionar à Tela de Início')).toBeInTheDocument();
    expect(screen.getByText(/Compartilhar/)).toBeInTheDocument();
    expect(screen.getByText(/100% no aparelho/)).toBeInTheDocument();
    expect(await screen.findByText(/barra de 20 kg/i)).toBeInTheDocument();
  });
});
