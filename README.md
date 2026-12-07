# Portal Para Todos

Portal educacional de acesso à informação, cidadania e inclusão. Desenvolvido com React e Vite.

## Executar localmente

1. Instale o Node.js (versão 20 ou superior).
2. No terminal, dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

3. Abra o endereço local exibido pelo Vite.

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

A compilação é gerada na pasta `dist/`.

## Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` compila o projeto e publica automaticamente a pasta `dist` quando há um push na branch `main`. Em **Settings → Pages**, selecione **GitHub Actions** como fonte de publicação.
