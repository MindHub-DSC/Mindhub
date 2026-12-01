import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/apiClient';

const AVISO_INDISPONIVEL = 'Serviço indisponível. Tente novamente em instantes.';

export function LoginPage() {
  const navegar = useNavigate();
  const [aviso, setAviso] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    // Impede o envio nativo, que recarregaria a página.
    evento.preventDefault();
    if (enviando) return;
    // Um novo envio começa sem o aviso do envio anterior.
    setAviso(null);
    const dados = new FormData(evento.currentTarget);
    const email = String(dados.get('email') ?? '');
    const senha = String(dados.get('senha') ?? '');
    if (email.trim() === '' || senha === '') {
      setAviso('Informe e-mail e senha.');
      return;
    }
    setEnviando(true);
    try {
      const resposta = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });
      // P4: o sucesso leva ao dashboard; a credencial não é guardada.
      if (resposta.ok) {
        navegar('/dashboard');
      } else if (resposta.status === 401) {
        setAviso('E-mail ou senha inválidos.');
      } else {
        setAviso(AVISO_INDISPONIVEL);
      }
    } catch {
      // Falha de rede: o aviso não traz a causa nem os dados do pedido.
      setAviso(AVISO_INDISPONIVEL);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Login</h1>
        <p>Informe suas credenciais para acessar o dashboard.</p>
        <form className="form" onSubmit={aoEnviar}>
          <label>
            E-mail
            <input type="email" name="email" placeholder="seu@email.com" />
          </label>
          <label>
            Senha
            <input type="password" name="senha" placeholder="Sua senha" />
          </label>
          {aviso && <p role="alert">{aviso}</p>}
          <button type="submit" disabled={enviando}>
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}
