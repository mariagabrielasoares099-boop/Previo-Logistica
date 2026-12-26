# Previo.ai 🚚 — primeira versão (HTML e JavaScript)

Protótipo de hackathon que simula o risco de alimentos perecíveis vencerem em trânsito quando o **WMS legado** demora a liberar as notas fiscais.

### 👉 [Demo na Vercel](https://previo-logistica.vercel.app) · [Código da versão Next.js](https://github.com/mariagabrielasoares099-boop/Previo--Logistica)

A demo publicada é a versão em **React, TypeScript e Next.js**. Este repositório guarda a landing page original, sem framework.

![Tela inicial do Previo](docs/tela.jpg)

> Os números são uma **estimativa educacional**, calculada por fórmula heurística. Prophet e XGBoost são a arquitetura proposta; não há modelos treinados.

## O que tem na página

- Problema e arquitetura proposta: **Prophet** (quando a fila trava) e **XGBoost** (quanto a carga arrisca)
- Simulador com 4 variáveis e cenários prontos: Carga Local, Gargalo WMS e Rota Crítica
- Bastidores: Erro 429, `@base44/sdk` e cache de deploy
- Menu no celular, foco visível e respeito a `prefers-reduced-motion`

## O hackathon

![Sala do hackathon durante uma apresentação](hackathon.jpg)

## Como rodar

```bash
python3 -m http.server 8000   # http://localhost:8000
```

Depois de mudar classes no HTML ou no JS, gere o CSS de novo:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i src.css -o styles.css --minify
```

## Estrutura

```
index.html      # página
app.js          # menu, simulador e foto
src.css         # tokens e componentes (fonte)
styles.css      # CSS compilado
hackathon.jpg   # foto do evento
vercel.json     # headers de segurança
```

## Stack

HTML5 · Tailwind CSS (compilado) · JavaScript puro

## Autoria

Desenvolvido por Maria Gabriela Soares, com apoio do Claude Code.
