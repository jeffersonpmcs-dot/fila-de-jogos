# Fila de Jogos

A Fila de Jogos é um catálogo pessoal para organizar os jogos que quero jogar, estou jogando ou já terminei. Cada registro tem nome, plataforma e status.

## Funcionalidades

- Cadastrar e listar jogos.
- Editar o nome, a plataforma e o status de um jogo.
- Excluir jogos com confirmação.
- Salvar os dados no SQLite e recuperá-los ao abrir a página novamente.

## Tecnologias

HTML, CSS, JavaScript, Fetch API, Node.js, Express e SQLite.

## Como executar

Use uma versão do Node.js com suporte ao módulo `node:sqlite`, como a 22.14 ou a 24.

No PowerShell, na pasta do projeto, execute:

```powershell
npm.cmd ci
npm.cmd start
```

Acesse [http://localhost:3000](http://localhost:3000/). O banco de dados é criado automaticamente na primeira execução.

## Avaliação de acessibilidade e usabilidade

- Navegar com `Tab` e `Shift + Tab` para conferir a ordem e a visibilidade do foco nos campos e botões.
- Reduzir a largura da janela para verificar se o formulário e a lista ficam empilhados, sem rolagem horizontal.