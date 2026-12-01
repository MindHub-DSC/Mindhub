import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/apiClient';

export function LoginPage() {
  const navegar = useNavigate();

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    // Impede o envio nativo, que recarregaria a página.
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const resposta = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: dados.get('email'),
        senha: dados.get('senha'),
      }),
    });
    // P4: o sucesso leva ao dashboard; a credencial não é guardada.
    if (resposta.ok) navegar('/dashboard');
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
          <button type="submit">Entrar</button>
        </form>
      </section>
    </main>
  );
}
