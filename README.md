# BookVerse — Biblioteca Digital

Aplicação de catálogo de biblioteca feita com React 18, Vite, Tailwind CSS v4 e componentes shadcn/ui. O objetivo é demonstrar componentes reutilizáveis, estado elevado, filtros, empréstimos, formulário controlado, tema escuro, Promises e o padrão Observer.

## Como executar

Requisitos: Node.js instalado.

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite no terminal.

Para verificar o build de produção:

```bash
npm run build
```

## Funcionalidades

- Catálogo separado da interface em `src/data/books.js`, com 12 livros e 6 gêneros.
- Filtro por gênero e busca por título/autor.
- Empréstimos sem duplicação, contador derivado do array e devolução.
- Formulário controlado com validação simples de e-mail.
- Alternância entre tema claro e escuro.
- Consulta simulada com `Promise` e `setTimeout`.
- Painel de atividade com Event Bus / Observer e cleanup no `useEffect`.

## Decisões técnicas

O estado do gênero ativo e dos empréstimos fica no componente `App`, que compartilha os dados por props com os componentes necessários. O contador de empréstimos é calculado por `loans.length`, evitando estado redundante. As atualizações do array usam spread e `filter`, sem modificar o estado original.

O catálogo é um módulo independente. Os componentes `Button`, `Input` e `Card` ficam em `src/components/ui/` e são usados na interface. O Tailwind CSS v4 é carregado pelo plugin oficial do Vite.

## RF7 — Ordem de execução do Event Loop

No exemplo abaixo:

```js
console.log("sincrono");
Promise.resolve().then(() => console.log("microtask"));
setTimeout(() => console.log("macrotask"), 0);
```

A ordem é:

1. `sincrono`
2. `microtask`
3. `macrotask`

Primeiro, o JavaScript executa o código síncrono na **call stack**. Quando a pilha fica livre, o Event Loop processa a fila de **microtask**, que inclui callbacks de `Promise.then`. Depois são processadas as tarefas da fila de **macrotask**, onde entra o callback de `setTimeout`. Por isso, mesmo com tempo zero, o `setTimeout` não passa na frente da microtask.

Na aplicação, a consulta de disponibilidade usa `Promise` com `setTimeout` de 1200 ms para simular uma resposta demorada. Enquanto aguarda, o botão mostra “Consultando...”.

## Diagrama do Observer

```mermaid
flowchart TD
  A[App / ações do usuário] -->|emit(event)| B[eventBus.js]
  B -->|notifica inscritos| C[ActivityPanel]
  C -->|subscribe(callback)| B
  C -->|useEffect cleanup| D[unsubscribe]
```

O event bus não depende de props para comunicar as ações ao painel. `subscribe` registra uma função e retorna `unsubscribe`. O `useEffect` do `ActivityPanel` faz a inscrição ao montar e remove a inscrição no cleanup. O painel guarda apenas as cinco atividades mais recentes.

## Capturas de tela para completar

Depois de iniciar o projeto, tire e adicione estas imagens nesta seção:

- `screenshots/desktop.png` — tela em largura de computador.
- `screenshots/mobile.png` — tela em largura de celular (use o modo responsivo do DevTools).
- `screenshots/dark-mode.png` — tela com tema escuro ativado.

Crie a pasta `screenshots/` e coloque nela as três imagens. Depois, você pode inserir aqui:

```md
![Desktop](screenshots/desktop.png)
![Mobile](screenshots/mobile.png)
![Tema escuro](screenshots/dark-mode.png)
```

## Histórico de commits

Preencha esta lista com os commits reais feitos durante o desenvolvimento. Não invente commits que não foram realizados.

- `feat: estrutura inicial com Vite e Tailwind v4`
- `feat: catálogo de livros e componentes principais`
- `feat: filtro por gênero e busca`
- `feat: empréstimos e devoluções`
- `feat: reserva, consulta assíncrona e tema escuro`
- `feat: painel Observer e documentação`

## Estrutura

```text
src/
  components/
    ui/              # Button, Input e Card
    ActivityPanel.jsx
    BookCard.jsx
    BookGrid.jsx
    FilterBar.jsx
    Footer.jsx
    Header.jsx
    LoanPanel.jsx
    ReservationForm.jsx
  data/books.js
  lib/eventBus.js
  lib/utils.js
  App.jsx
  index.css
  main.jsx
```

## Observação sobre a entrega

O projeto deve ser publicado em um repositório GitHub. Não envie `node_modules` nem `dist`. Confira se a branch padrão contém a versão final e se o professor tem acesso ao repositório.
