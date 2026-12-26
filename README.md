# Previo.ai — Predictive Cold-Chain

Landing page de um estudo de Machine Learning feito em hackathon: **Previo** usa **Prophet** e **XGBoost** para prever o risco de alimentos perecíveis vencerem em trânsito quando o **WMS legado** demora a dar entrada nas notas fiscais.

## O problema

Em indústrias alimentícias, o atraso na escrituração e liberação de NF-e no WMS consome o shelf-life ainda na doca. O resultado é perda de mercadoria, recusa no varejo e gasto duplo de frota refrigerada.

## Arquitetura de ML (conceito)

| Modelo | Papel |
|---|---|
| **Prophet** | Séries temporais: sazonalidade da retenção de notas no WMS e dos custos de frota. |
| **XGBoost** | Classificação do risco de vencimento em trânsito e estimativa do prejuízo financeiro por carga. |

> **Nota:** a página é uma demonstração. O simulador interativo usa uma fórmula heurística em JavaScript, não os modelos treinados, e os números do hero (ex.: `-38%`, `R$ 18.400`) são ilustrativos.

## O que tem na página

- Hero, problema e arquitetura técnica
- **Simulador de risco** com 4 sliders: atraso no WMS, shelf-life, horas de rota e valor da carga. Calcula probabilidade de perda, prejuízo e recomendação operacional
- Bastidores do hackathon: desafios com rate limit (Erro 429) e dependência do `@base44/sdk`, além dos aprendizados

## Estrutura do projeto

```
Previo-Logistica/
├── index.html       # Landing page
├── app.js           # Simulador e foto
├── styles.css       # Tailwind compilado (gerado de src.css)
├── vercel.json      # Headers de segurança
├── hackathon.jpg    # (opcional) foto do evento, carregada automaticamente
├── README.md
└── .gitignore
```

## Como rodar

Não há build no deploy. Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Foto do hackathon

Salve a imagem como `hackathon.jpg` na raiz. Sem ela, a página mostra um botão para pré-visualizar uma foto local.

## Deploy no GitHub Pages

Em **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)`.

## Segurança

Headers em `vercel.json`, CSP sem `'unsafe-inline'` e nenhum script de terceiros. O GitHub Pages não aplica `vercel.json`; lá vale só a CSP da tag `<meta>`.

Depois de mudar classes no HTML ou no JS, gere o CSS de novo:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i src.css -o styles.css --minify
```

## Stack

HTML5 · Tailwind CSS (compilado) · JavaScript puro · Fontes Inter e JetBrains Mono

## Autoria

Desenvolvido por Maria Gabriela Soares — Portfólio de Engenharia de Dados & IA.
