const wmsInput = document.getElementById('wmsInput');
const shelfInput = document.getElementById('shelfInput');
const routeInput = document.getElementById('routeInput');
const cargoInput = document.getElementById('cargoInput');

const wmsVal = document.getElementById('wmsVal');
const shelfVal = document.getElementById('shelfVal');
const routeVal = document.getElementById('routeVal');
const cargoVal = document.getElementById('cargoVal');

const riskBadge = document.getElementById('riskBadge');
const probText = document.getElementById('probText');
const lossText = document.getElementById('lossText');
const lifeUsedText = document.getElementById('lifeUsedText');
const lifeBar = document.getElementById('lifeBar');
const recommendationBox = document.getElementById('recommendationBox');

// Monta o texto com nós do DOM: nada é interpretado como HTML.
function setRecommendation(className, title, text) {
  const strong = document.createElement('strong');
  strong.className = className;
  strong.textContent = title;
  recommendationBox.replaceChildren(strong, ` ${text}`);
}

function updateSimulation() {
  const wms = Number(wmsInput.value);
  const shelf = Number(shelfInput.value);
  const route = Number(routeInput.value);
  const cargo = Number(cargoInput.value);

  wmsVal.textContent = `${wms} horas`;
  shelfVal.textContent = `${shelf} horas`;
  routeVal.textContent = `${route} horas`;
  cargoVal.textContent = `R$ ${cargo.toLocaleString('pt-BR')}`;

  const totalHours = wms + route;
  const ratio = totalHours / shelf;
  const pct = Math.min(100, Math.round(ratio * 100));

  // Cálculo simulado inspirado na combinação de atraso + perecibilidade
  const riskProb = Math.min(99, Math.max(4, Math.round((ratio * 0.85 + (wms / 48) * 0.25) * 100)));
  const potentialLoss = Math.round(cargo * (riskProb / 100));

  probText.textContent = `${riskProb}%`;
  lossText.textContent = `R$ ${potentialLoss.toLocaleString('pt-BR')}`;
  lifeUsedText.textContent = `${totalHours}h / ${shelf}h (${pct}%)`;
  lifeBar.style.width = `${pct}%`;

  if (riskProb >= 70) {
    riskBadge.textContent = 'RISCO CRÍTICO DE PERDA';
    riskBadge.className = 'rounded-full px-3 py-1 font-mono text-xs font-bold bg-rose-500/20 text-rose-300';
    probText.className = 'mt-1 text-3xl font-extrabold font-mono text-rose-400';
    lifeBar.className = 'h-full rounded-full bg-rose-500 transition-all duration-300';
    setRecommendation('text-rose-400', 'Alerta Vermelho:', 'Alta chance de vencimento em trânsito. Priorizar emissão imediata da nota fiscal no WMS e redirecionar carga para centro de distribuição mais próximo.');
  } else if (riskProb >= 40) {
    riskBadge.textContent = 'RISCO MODERADO';
    riskBadge.className = 'rounded-full px-3 py-1 font-mono text-xs font-bold bg-amber-500/20 text-amber-300';
    probText.className = 'mt-1 text-3xl font-extrabold font-mono text-amber-400';
    lifeBar.className = 'h-full rounded-full bg-amber-500 transition-all duration-300';
    setRecommendation('text-amber-300', 'Ação sugerida:', 'Antecipar faturamento da NF-e na fila do WMS e evitar paradas intermediárias para preservar margem de entrega no cliente.');
  } else {
    riskBadge.textContent = 'OPERAÇÃO SEGURA';
    riskBadge.className = 'rounded-full px-3 py-1 font-mono text-xs font-bold bg-emerald-500/20 text-emerald-300';
    probText.className = 'mt-1 text-3xl font-extrabold font-mono text-emerald-400';
    lifeBar.className = 'h-full rounded-full bg-emerald-500 transition-all duration-300';
    setRecommendation('text-emerald-400', 'Fluxo Saudável:', 'Janela de liberação no WMS compatível com o shelf-life e o tempo de rota. Seguir cronograma padrão da frota.');
  }
}

[wmsInput, shelfInput, routeInput, cargoInput].forEach(el => el.addEventListener('input', updateSimulation));
updateSimulation();

// Tenta carregar ./hackathon.jpg automaticamente se existir no repositório do GitHub
const eventPhoto = document.getElementById('eventPhoto');
const photoPlaceholder = document.getElementById('photoPlaceholder');
const photoInput = document.getElementById('photoInput');

const testImg = new Image();
testImg.onload = () => {
  eventPhoto.src = './hackathon.jpg';
  eventPhoto.classList.remove('hidden');
  photoPlaceholder.classList.add('hidden');
};
testImg.src = './hackathon.jpg';

// Preview manual caso abra localmente antes de subir no GitHub
photoInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    eventPhoto.src = ev.target.result;
    eventPhoto.classList.remove('hidden');
    photoPlaceholder.classList.add('hidden');
  };
  reader.readAsDataURL(file);
});
  
