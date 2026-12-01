# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: sem preventDefault (recarrega a página)

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:39Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 618ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 543ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/pages/LoginPage.test.tsx:69:26
     67|     const naoCancelado = fireEvent.submit(formulario);
     68|
     69|     expect(naoCancelado).toBe(false);
       |                          ^
     70|     expect(fetchMock).toHaveBeenCalledTimes(1);
     71|     const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestI…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:37
   Duration  1.66s (tests 40%, environment 40%, setup 9%, import 6%, transform 3%)
```

## Mutação: rota errada

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:42Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 603ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 525ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected 'http://api.teste/login' to be 'http://api.teste/auth/login' // Object.is equality

Expected: "http://api.teste/auth/login"
Received: "http://api.teste/login"

 ❯ src/pages/LoginPage.test.tsx:72:17
     70|     expect(fetchMock).toHaveBeenCalledTimes(1);
     71|     const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestI…
     72|     expect(url).toBe(`${API}/auth/login`);
       |                 ^
     73|     expect(opcoes.method).toBe('POST');
     74|     expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:40
   Duration  1.63s (tests 40%, environment 40%, setup 9%, import 7%, transform 3%)
```

## Mutação: método GET

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:45Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 638ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 547ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected 'GET' to be 'POST' // Object.is equality

Expected: "POST"
Received: "GET"

 ❯ src/pages/LoginPage.test.tsx:73:27
     71|     const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestI…
     72|     expect(url).toBe(`${API}/auth/login`);
     73|     expect(opcoes.method).toBe('POST');
       |                           ^
     74|     expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json…
     75|     expect(JSON.parse(opcoes.body as string)).toEqual({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:43
   Duration  1.72s (tests 40%, environment 40%, setup 9%, import 6%, transform 3%, worker 1%)
```

## Mutação: senha não enviada

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:48Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 625ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 554ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected { email: 'ana@example.com' } to deeply equal { email: 'ana@example.com', …(1) }

- Expected
+ Received

  {
    "email": "ana@example.com",
-   "senha": "senha-correta-1",
  }

 ❯ src/pages/LoginPage.test.tsx:75:47
     73|     expect(opcoes.method).toBe('POST');
     74|     expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json…
     75|     expect(JSON.parse(opcoes.body as string)).toEqual({
       |                                               ^
     76|       email: 'ana@example.com',
     77|       senha: 'senha-correta-1',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:46
   Duration  1.70s (environment 41%, tests 40%, setup 9%, import 7%, transform 3%)
```

## Mutação: campos trocados

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:50Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 609ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 537ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected { email: 'senha-correta-1', …(1) } to deeply equal { email: 'ana@example.com', …(1) }

- Expected
+ Received

  {
-   "email": "ana@example.com",
+   "email": "senha-correta-1",
    "senha": "senha-correta-1",
  }

 ❯ src/pages/LoginPage.test.tsx:75:47
     73|     expect(opcoes.method).toBe('POST');
     74|     expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json…
     75|     expect(JSON.parse(opcoes.body as string)).toEqual({
       |                                               ^
     76|       email: 'ana@example.com',
     77|       senha: 'senha-correta-1',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:49
   Duration  1.59s (tests 42%, environment 37%, setup 10%, import 7%, transform 3%, worker 1%)
```

## Mutação: URL base fixa em vez da configuração

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:14:53Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 556ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 484ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected 'http://localhost:3000/auth/login' to be 'http://api.teste/auth/login' // Object.is equality

Expected: "http://api.teste/auth/login"
Received: "http://localhost:3000/auth/login"

 ❯ src/pages/LoginPage.test.tsx:72:17
     70|     expect(fetchMock).toHaveBeenCalledTimes(1);
     71|     const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestI…
     72|     expect(url).toBe(`${API}/auth/login`);
       |                 ^
     73|     expect(opcoes.method).toBe('POST');
     74|     expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:14:51
   Duration  1.64s (environment 42%, tests 37%, setup 9%, import 7%, transform 4%, worker 1%)
```

