import { render, screen } from '@testing-library/react';
import { AppRoutes } from './AppRoutes';

function abrir(caminho: string) {
  window.history.pushState({}, '', caminho);
  render(<AppRoutes />);
}

describe('AppRoutes (rotas públicas do Material 15)', () => {
  it('CA01: a rota / redireciona para /login e mostra a página de login', () => {
    abrir('/');

    expect(window.location.pathname).toBe('/login');
    expect(
      screen.getByRole('heading', { name: 'Login' }),
    ).toBeInTheDocument();
  });

  it('CA02: a rota /login mostra o formulário de login', () => {
    abrir('/login');

    expect(
      screen.getByRole('heading', { name: 'Login' }),
    ).toBeInTheDocument();
  });

  it('CA03: a rota /dashboard mostra a área autenticada (ainda sem proteção)', () => {
    abrir('/dashboard');

    expect(
      screen.getByRole('heading', { name: 'Dashboard' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Esta página representará uma área autenticada.'),
    ).toBeInTheDocument();
  });

  it('CA04: a rota /unauthorized mostra "Acesso negado"', () => {
    abrir('/unauthorized');

    expect(
      screen.getByRole('heading', { name: 'Acesso negado' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Você não possui permissão para acessar esta página.'),
    ).toBeInTheDocument();
  });
});
