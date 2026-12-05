# OneQuiz

Projeto de quiz sobre personagens de One Piece. Atualmente, o projeto está em sua fase de teste básico: uma página local com identidade visual própria, pesquisa de personagens e exibição das informações armazenadas em uma base JSON.

## Estado atual do projeto

Nesta primeira etapa, a aplicação:

- Exibe o título OneQuiz fixado e centralizado no topo.
- Permite pesquisar personagens pelo nome.
- Apresenta sugestões enquanto o usuário digita.
- Exibe a ficha do personagem selecionado.
- Utiliza uma base JSON local, sem necessidade de banco de dados ou API.

A base inicial está em `src/data/personagens_east_blue_relevantes.json`.

Funcionalidades futuras, como sorteio diário, sistema de tentativas, pontuação, banco de dados e publicação, ainda não fazem parte desta fase.

## Tecnologias

- **Node.js**: ambiente de execução do JavaScript.
- **npm**: gerenciador de dependências utilizado nos comandos deste documento.
- **Next.js**: framework da aplicação.
- **React**: biblioteca de interface.
- **TypeScript**: tipagem estática.
- **CSS**: estilização da página.
- **JSON**: armazenamento local dos dados dos personagens.

A interface utiliza a fonte `Pirata One`, carregada do Google Fonts. Portanto, a primeira visualização da fonte depende de conexão com a internet. A busca e os dados dos personagens permanecem locais.

## Requisitos para desenvolvimento

Antes de iniciar, instale:

1. **Node.js em versão LTS**, preferencialmente a versão LTS vigente.
2. **npm**, que normalmente é instalado junto com o Node.js.
3. **Git**, para clonar o repositório e trabalhar com branches.
4. Um editor de código, como o Visual Studio Code.

Para conferir se Node.js, npm e Git estão disponíveis:

```bash
node -v
npm -v
git --version
```

## Como obter o projeto

Se ainda não tiver o repositório na máquina:

```bash
git clone URL_DO_REPOSITORIO
cd NOME_DA_PASTA
```

Substitua `URL_DO_REPOSITORIO` pelo endereço real do repositório.

Se o projeto já estiver na máquina, entre na pasta pelo terminal:

```bash
cd NOME_DA_PASTA
```

## Instalação das dependências

Na raiz do projeto, execute:

```bash
npm install
```

Esse comando instala as dependências declaradas no `package.json`.

Se o repositório utilizar `package-lock.json`, mantenha esse arquivo versionado e prefira `npm ci` para instalar exatamente as versões registradas:

```bash
npm ci
```

Não apague nem altere o arquivo de lock sem necessidade. Alterações nas dependências devem ser intencionais e acompanhadas da atualização do lock.

## Como iniciar localmente

Após instalar as dependências:

```bash
npm run dev
```

Abra no navegador:

```text
http://localhost:3000
```

Para encerrar o servidor local, pressione `Ctrl + C` no terminal.

## Comandos úteis

Os scripts disponíveis dependem do `package.json` do repositório. Em uma configuração padrão do Next.js, os comandos normalmente são:

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção para verificar se a aplicação compila. |
| `npm run start` | Inicia a aplicação compilada. Deve ser executado após `npm run build`. |
| `npm run lint` | Executa a análise estática, caso o script esteja configurado. |

Antes de abrir um Pull Request, execute pelo menos:

```bash
npm run build
```

Se o projeto possuir testes automatizados, execute também o comando de testes definido no `package.json`.

## Estrutura principal

```text
onequiz/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   └── globals.css
│   └── data/
│       └── personagens_east_blue_relevantes.json
├── public/
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── README.md
└── CONTRIBUTING.md
```

A estrutura pode evoluir conforme novas funcionalidades forem implementadas.

- `src/app/page.tsx`: página principal.
- `src/app/globals.css`: estilos globais.
- `src/data/personagens_east_blue_relevantes.json`: dados locais dos personagens.
- `public/`: arquivos estáticos, como imagens e ícones.
- `package.json`: dependências e scripts do projeto.

## Dados dos personagens

A base atual é um arquivo JSON. Ao adicionar ou alterar personagens:

- Preserve o padrão de propriedades já utilizado.
- Não altere o nome das propriedades sem atualizar os componentes que consomem esses dados.
- Utilize `null` quando uma informação não estiver disponível, respeitando o padrão existente.
- Mantenha os tipos coerentes: números para altura, recompensa e capítulo; listas para afiliações e Haki; objetos para a estreia.
- Confira se o JSON continua válido após a edição.

## Observações importantes

- Nesta fase, não é necessário configurar banco de dados, autenticação, API ou hospedagem.
- Não inclua chaves, tokens, senhas ou outros segredos no código ou no repositório.
- Não instale bibliotecas sem uma necessidade clara. Prefira manter o projeto simples.
- Não faça alterações diretamente na branch `main`. Consulte o `CONTRIBUTING.md` antes de começar qualquer tarefa.
