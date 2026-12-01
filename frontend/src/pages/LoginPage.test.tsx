import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';
import { LoginPage } from './LoginPage';

/** Endereço da API nos testes: vem de `test.env` em vite.config.ts. */
const API = 'http://api.teste';

function renderizar() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );
}

function respostaJson(status: number, corpo: unknown = {}) {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('LoginPage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('CA05: mostra o campo de e-mail do tipo email com o placeholder do material', () => {
    renderizar();

    const email = screen.getByLabelText('E-mail');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('placeholder', 'seu@email.com');
  });

  it('CA06: mostra o campo de senha do tipo password, que não exibe o texto digitado', () => {
    renderizar();

    const senha = screen.getByLabelText('Senha');
    expect(senha).toHaveAttribute('type', 'password');
    expect(senha).toHaveAttribute('placeholder', 'Sua senha');
  });

  it('CA07: tem o botão "Entrar" que envia o formulário', () => {
    renderizar();

    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute(
      'type',
      'submit',
    );
  });

  // UC25, F08 (substitui o CA08 do UC24, ver ADR-0008)
  it('should send the form data without reloading the page (CA08)', async () => {
    const fetchMock = vi.fn().mockResolvedValue(respostaJson(200));
    vi.stubGlobal('fetch', fetchMock);
    renderizar();
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-correta-1');
    const formulario = screen
      .getByRole('button', { name: 'Entrar' })
      .closest('form') as HTMLFormElement;

    // fireEvent devolve false quando o envio nativo (recarga da página) foi cancelado.
    const naoCancelado = fireEvent.submit(formulario);

    expect(naoCancelado).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`${API}/auth/login`);
    expect(opcoes.method).toBe('POST');
    expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(opcoes.body as string)).toEqual({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });
  });

  // UC25, F15 (decisão P4: sucesso leva ao dashboard, sem guardar a credencial)
  it('should go to the dashboard when the login is accepted (CA15)', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          respostaJson(200, { accessToken: 'token-x', usuario: {} }),
        ),
    );
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<p>Área do dashboard</p>} />
        </Routes>
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-correta-1');

    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByText('Área do dashboard')).toBeInTheDocument();
    // A credencial não é guardada no navegador (fora do escopo, P4).
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  // UC25, F09
  it.each([
    ['e-mail vazio', '', 'senha-correta-1'],
    ['e-mail só com espaços', '   ', 'senha-correta-1'],
    ['senha vazia', 'ana@example.com', ''],
  ])(
    'should warn and send nothing when a field is empty (CA09): %s',
    async (_caso, email, senha) => {
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);
      renderizar();
      if (email) await userEvent.type(screen.getByLabelText('E-mail'), email);
      if (senha) await userEvent.type(screen.getByLabelText('Senha'), senha);

      fireEvent.submit(
        screen.getByRole('button', { name: 'Entrar' }).closest('form')!,
      );

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Informe e-mail e senha.',
      );
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  // UC25, F10 (também fecha a lacuna da F15: a recusa não navega)
  it('should show the invalid credentials warning when the login is refused (CA10)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        respostaJson(401, {
          statusCode: 401,
          message: 'E-mail ou senha inválidos.',
        }),
      ),
    );
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<p>Área do dashboard</p>} />
        </Routes>
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-errada-2');

    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'E-mail ou senha inválidos.',
    );
    expect(screen.queryByText('Área do dashboard')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
  });

  // UC25, F11
  it('should disable the button while the request is in progress (CA11)', async () => {
    let responder: (resposta: Response) => void = () => {};
    const fetchMock = vi.fn(
      () => new Promise<Response>((resolver) => (responder = resolver)),
    );
    vi.stubGlobal('fetch', fetchMock);
    renderizar();
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-correta-1');
    const botao = screen.getByRole('button', { name: 'Entrar' });
    const formulario = botao.closest('form') as HTMLFormElement;

    fireEvent.submit(formulario);

    await waitFor(() => expect(botao).toBeDisabled());
    // Um segundo envio durante a espera não chama a API de novo.
    fireEvent.submit(formulario);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    responder(respostaJson(401));

    await waitFor(() => expect(botao).toBeEnabled());
  });

  // UC25, F11, caracterização: passou de primeira; achada pela mutação (o botão
  // não pode ficar preso quando o envio é recusado antes de sair da tela).
  it('should keep the button enabled when the form is refused before sending (CA11, characterization)', async () => {
    vi.stubGlobal('fetch', vi.fn());
    renderizar();
    const botao = screen.getByRole('button', { name: 'Entrar' });

    fireEvent.submit(botao.closest('form') as HTMLFormElement);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(botao).toBeEnabled();
  });

  // UC25, F12
  it('should clear the previous warning on a new submit (CA12)', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(respostaJson(401))
      .mockReturnValueOnce(new Promise<Response>(() => {}));
    vi.stubGlobal('fetch', fetchMock);
    renderizar();
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-errada-2');
    const formulario = screen
      .getByRole('button', { name: 'Entrar' })
      .closest('form') as HTMLFormElement;
    fireEvent.submit(formulario);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'E-mail ou senha inválidos.',
    );

    fireEvent.submit(formulario);

    await waitFor(() =>
      expect(screen.queryByRole('alert')).not.toBeInTheDocument(),
    );
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  // UC25, F13
  it.each([
    ['a API não responde (falha de rede)', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['a API responde 503', () => Promise.resolve(respostaJson(503))],
    ['a API responde 500', () => Promise.resolve(respostaJson(500))],
  ])(
    'should show the unavailable warning when the request fails (CA13): %s',
    async (_caso, resposta) => {
      vi.stubGlobal('fetch', vi.fn(resposta));
      renderizar();
      await userEvent.type(screen.getByLabelText('E-mail'), 'ana@example.com');
      await userEvent.type(screen.getByLabelText('Senha'), 'senha-correta-1');

      await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Serviço indisponível. Tente novamente em instantes.',
      );
      expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled();
    },
  );

  // UC25, F14. Forma da prova (decidida antes): relógio simulado e um fetch
  // que só termina quando o AbortSignal é acionado.
  describe('prazo de espera de 10 segundos', () => {
    let sinais: AbortSignal[];

    beforeEach(() => {
      vi.useFakeTimers();
      sinais = [];
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    function preencherEEnviar(
      resposta: (sinal: AbortSignal) => Promise<Response>,
    ) {
      vi.stubGlobal(
        'fetch',
        vi.fn((_url: string, opcoes: RequestInit) => {
          const sinal = opcoes.signal as AbortSignal;
          sinais.push(sinal);
          return resposta(sinal);
        }),
      );
      renderizar();
      fireEvent.change(screen.getByLabelText('E-mail'), {
        target: { value: 'ana@example.com' },
      });
      fireEvent.change(screen.getByLabelText('Senha'), {
        target: { value: 'senha-correta-1' },
      });
      fireEvent.submit(
        screen.getByRole('button', { name: 'Entrar' }).closest('form')!,
      );
    }

    const semResposta = (sinal: AbortSignal) =>
      new Promise<Response>((_resolver, rejeitar) => {
        sinal.addEventListener('abort', () =>
          rejeitar(new DOMException('Aborted', 'AbortError')),
        );
      });

    it('should end the wait and warn when there is no response in time (CA14)', async () => {
      preencherEEnviar(semResposta);
      const botao = screen.getByRole('button', { name: 'Entrar' });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(9_999);
      });
      // Ainda dentro do prazo: espera em andamento, sem aviso.
      expect(botao).toBeDisabled();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1);
      });

      expect(screen.getByRole('alert')).toHaveTextContent(
        'Serviço indisponível. Tente novamente em instantes.',
      );
      expect(botao).toBeEnabled();
      expect(sinais[0]?.aborted).toBe(true);
    });

    it('should not cancel a request that answered in time (CA14, characterization)', async () => {
      preencherEEnviar(() => Promise.resolve(respostaJson(401)));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(10_000);
      });

      expect(sinais[0]?.aborted).toBe(false);
      expect(screen.getByRole('alert')).toHaveTextContent(
        'E-mail ou senha inválidos.',
      );
    });
  });
});
