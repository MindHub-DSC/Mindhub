import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import { LoginPage } from './LoginPage';

describe('LoginPage (interface preparada, sem login real)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('CA05: mostra o campo de e-mail do tipo email com o placeholder do material', () => {
    render(<LoginPage />);

    const email = screen.getByLabelText('E-mail');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('placeholder', 'seu@email.com');
  });

  it('CA06: mostra o campo de senha do tipo password, que não exibe o texto digitado', () => {
    render(<LoginPage />);

    const senha = screen.getByLabelText('Senha');
    expect(senha).toHaveAttribute('type', 'password');
    expect(senha).toHaveAttribute('placeholder', 'Sua senha');
  });

  it('CA07: tem o botão "Entrar" que envia o formulário', () => {
    render(<LoginPage />);

    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute(
      'type',
      'submit',
    );
  });

  it('CA08 (caracterização): enviar o formulário ainda não chama a API', () => {
    const fetchEspiao = vi.fn();
    vi.stubGlobal('fetch', fetchEspiao);
    render(<LoginPage />);
    const formulario = screen
      .getByRole('button', { name: 'Entrar' })
      .closest('form') as HTMLFormElement;
    // Evita a navegação nativa do jsdom; só observamos se houve chamada à API.
    formulario.addEventListener('submit', (e) => e.preventDefault());

    fireEvent.submit(formulario);

    expect(fetchEspiao).not.toHaveBeenCalled();
  });
});
