# Guia de Contribuição - OneQuiz

Este documento define o fluxo de trabalho e as regras para contribuir com o OneQuiz.

A regra central é: **toda contribuição deve partir de uma `main` atualizada e ser desenvolvida em uma branch própria. Nunca publique diretamente na `main`.**

---

## 0. Antes de começar (todo dia, sempre)

Primeira coisa de cada sessão de trabalho, antes de escrever qualquer linha:

```bash
git fetch --all --prune
git status -sb          # mostra se está ahead/behind do remoto
```

Se estiver atrás da `main`:

```bash
git switch main
git pull origin main
```

Se já estiver em uma branch de trabalho (`feature/*`, `fix/*`, etc.) e a `main` andou:

```bash
git pull --rebase origin main
```

Nunca passe um dia inteiro sem sincronizar. Quanto mais tempo a branch fica distante da `main`, maior o risco de conflitos e retrabalho.

> **Atenção:** se houver alterações locais não commitadas, salve-as em um commit ou guarde-as com `git stash` antes de sincronizar ou trocar de branch. Nunca descarte alterações para conseguir atualizar.

---

## 1. Regras obrigatórias

1. Nunca desenvolva diretamente na branch `main`.
2. Nunca faça `push` diretamente para `main`.
3. Toda tarefa deve ser desenvolvida em uma branch separada.
4. O nome da branch deve começar com `feature/`, `fix/`, `docs/` ou outro prefixo acordado para o tipo de trabalho. Para novas funcionalidades, use obrigatoriamente `feature/nome-curto-da-feature`.
5. Antes de começar a trabalhar no dia, sincronize sua cópia local com a `main` remota.
6. Antes de abrir ou atualizar um Pull Request, integre as mudanças mais recentes da `main` à sua branch via rebase.
7. Toda alteração deve ser enviada por Pull Request (PR) e revisada antes de ser incorporada à `main`.
8. Não envie arquivos temporários, dependências instaladas (`node_modules`) ou arquivos locais de configuração (`.env`) com informações privadas.

---

## 2. Criando uma branch para a tarefa

Sempre crie a branch a partir da `main` atualizada:

```bash
git switch main
git pull origin main
git switch -c feature/nome-curto-da-feature
```

Exemplos de novas funcionalidades:

```text
feature/daily-character
feature/character-filters
feature/quiz-score
```

Para outros tipos de alteração, utilize prefixos claros:

```text
fix/search-accent-filter
docs/update-readme
refactor/character-data
```

Use nomes curtos, em letras minúsculas, sem espaços e com palavras separadas por hífen.

---

## 3. Desenvolvendo e registrando alterações

Faça commits pequenos e objetivos. Cada commit deve representar uma alteração coerente.

Padrão de prefixos: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.

Exemplos de mensagens:

```text
feat: add daily character selection
fix: correct character search
docs: update project setup instructions
refactor: organize character data access
```

Evite mensagens genéricas, como `ajustes`, `alterações`, `teste` ou `final`.

Antes de enviar, confira o estado do repositório:

```bash
git status
git diff
```

Não inclua alterações que não pertençam à tarefa.

---

## 4. Mantendo a branch atualizada com a main (Rebase)

A sincronização deve acontecer diariamente e também **antes de abrir ou atualizar um Pull Request**, para evitar conflitos e manter o histórico limpo.

Com sua branch de trabalho ativa:

```bash
git fetch --all --prune
git pull --rebase origin main
```

Esse procedimento reaplica os seus commits por cima das mudanças mais recentes da `main`, sem criar commits de merge desnecessários.

### Se ocorrerem conflitos durante o rebase:

1. Abra os arquivos indicados pelo Git.
2. Resolva os conflitos considerando tanto a implementação da sua tarefa quanto as alterações que chegaram à `main`.
3. Confira os arquivos resolvidos e adicione-os ao stage:

```bash
git add .
git rebase --continue
```

*(Caso precise cancelar o rebase e voltar ao estado anterior, execute `git rebase --abort`.)*

Não escolha automaticamente um dos lados do conflito sem entender o impacto da decisão.

---

## 5. Enviando a branch para o repositório remoto

Envie somente sua branch de trabalho:

```bash
git push -u origin feature/nome-curto-da-feature
```

Nunca utilize `git push origin main` para publicar alterações.

Se a branch já existir no remoto, os próximos envios podem ser feitos com:

```bash
git push
```

> **Nota:** Se você já havia enviado a branch para o GitHub anteriormente e acabou de rodar `git pull --rebase origin main`, o histórico local foi reescrito. Nesse caso, atualize sua branch remota com segurança usando:
> ```bash
> git push --force-with-lease
> ```
> *(Nunca use `--force-with-lease` na `main`, apenas na sua própria branch de trabalho.)*

---

## 6. Pull Request

Quando a tarefa estiver concluída:

1. Sincronize sua branch com `origin/main` (`git pull --rebase origin main`).
2. Execute as verificações disponíveis localmente, incluindo o build (`npm run build`).
3. Revise o diff para garantir que não há arquivos ou alterações indevidas.
4. Abra um Pull Request da sua branch para `main`.
5. Descreva o que foi alterado, por que a alteração foi necessária e como foi testada.
6. Aguarde a revisão e a aprovação antes da integração.

O Pull Request deve ter um título claro, por exemplo:

```text
feat: add daily character selection
```

Não integre o próprio trabalho diretamente na `main` fora do fluxo de Pull Request.

---

## 7. Encerrando uma tarefa

Após a aprovação e integração do Pull Request:

```bash
git switch main
git fetch --all --prune
git pull origin main
git branch -d feature/nome-curto-da-feature
```

Se a branch remota não for removida automaticamente pelo serviço de hospedagem e não houver mais necessidade dela:

```bash
git push origin --delete feature/nome-curto-da-feature
```

Para iniciar outra tarefa, crie uma nova branch a partir da `main` atualizada.

---

## 8. Checklist antes de abrir um Pull Request

- [ ] A tarefa foi desenvolvida em uma branch própria.
- [ ] A branch segue o padrão de nomenclatura.
- [ ] A branch foi criada a partir da `main` atualizada.
- [ ] As mudanças mais recentes de `main` foram integradas à branch (`git pull --rebase origin main`).
- [ ] Não há alterações não relacionadas à tarefa.
- [ ] Não foram incluídos segredos, credenciais ou arquivos locais.
- [ ] O projeto compila com `npm run build`.
- [ ] Os testes e verificações disponíveis foram executados.
- [ ] O Pull Request tem descrição clara e está direcionado para `main`.

---

## 9. Fluxo resumido

```text
Verificar status e sincronizar main (fetch --all --prune)
      |
      v
Criar branch da tarefa
      |
      v
Desenvolver e fazer commits
      |
      v
Sincronizar novamente com main (pull --rebase origin main)
      |
      v
Testar e revisar alterações
      |
      v
Enviar branch e abrir Pull Request
      |
      v
Revisão e aprovação
      |
      v
Integração na main e limpeza da branch
```

Em caso de dúvida sobre o fluxo, não publique diretamente na `main`. Peça orientação antes de contornar as regras deste documento.