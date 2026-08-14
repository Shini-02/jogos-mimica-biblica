# Mímica Bíblica 🎭

Jogo de mímica para eventos: sorteia uma cena/momento bíblico (não um personagem isolado) para um jogador mimicar sem falar. O time tem **3 minutos no total** para acertar **3 cenas diferentes**, com **1 skip** disponível para pular uma cena difícil.

## Como jogar
1. Abra o jogo no celular e passe para quem vai mimicar.
2. Toque em **Começar** → **Toque para revelar** (só quem vai mimicar deve ver a tela). O cronômetro de 3 minutos começa aqui.
3. Faça a mímica até o time acertar, ou aperte **Pular** (só 1 por partida).
4. O jogo sorteia a próxima cena automaticamente. Acertando 3 cenas antes do tempo acabar, o time vence.

## Editar a lista de cenas
Edite o array `ITEMS` em [`data.js`](data.js) — cada item é uma string com a cena/ação a ser mimicada.

## Rodar localmente
Basta abrir `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
npx serve .
```

## Deploy no Vercel
1. Crie um repositório Git nesta pasta (`git init`, `git add .`, `git commit`).
2. Suba para o GitHub.
3. No [vercel.com](https://vercel.com), clique em **New Project**, importe o repositório.
4. Não é necessário nenhum "Build Command" ou "Framework" — é um site estático puro. Deploy automático.
