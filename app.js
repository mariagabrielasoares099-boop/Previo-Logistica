const $ = (id) => document.getElementById(id);
const brl = (v) => `R$ ${v.toLocaleString('pt-BR')}`;

/* Menu do celular */
const menuBtn = $('menuBtn');
const menu = $('menuMobile');
function abrirMenu(aberto) {
  menu.hidden = !aberto;
  menuBtn.setAttribute('aria-expanded', String(aberto));
}
menuBtn.addEventListener('click', () => abrirMenu(menu.hidden));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); menuBtn.focus(); }
});

/* Simulador (estimativa heurística, sem modelo treinado) */
const campos = { wms: $('wms'), shelf: $('shelf'), route: $('route'), cargo: $('cargo') };
const cenarios = {
  local: { wms: 4, shelf: 72, route: 8, cargo: 20000 },
  gargalo: { wms: 30, shelf: 96, route: 24, cargo: 45000 },
  critica: { wms: 20, shelf: 96, route: 64, cargo: 90000 },
  padrao: { wms: 14, shelf: 72, route: 28, cargo: 35000 },
};
const niveis = {
  critico: ['RISCO CRÍTICO DE PERDA', 'Priorizar a emissão da nota no WMS e redirecionar a carga para o centro de distribuição mais próximo.'],
  moderado: ['RISCO MODERADO', 'Antecipar o faturamento da NF-e na fila do WMS e evitar paradas intermediárias.'],
  seguro: ['OPERAÇÃO SEGURA', 'Liberação compatível com o shelf-life e a rota. Seguir o cronograma padrão da frota.'],
};
const botoesCenario = document.querySelectorAll('[data-cenario]');

function simular() {
  const wms = Number(campos.wms.value);
  const shelf = Number(campos.shelf.value);
  const route = Number(campos.route.value);
  const cargo = Number(campos.cargo.value);

  const horas = wms + route;
  const razao = horas / shelf;
  const consumo = Math.min(100, Math.round(razao * 100));
  const prob = Math.min(99, Math.max(4, Math.round((razao * 0.85 + (wms / 48) * 0.25) * 100)));
  const nivel = prob >= 70 ? 'critico' : prob >= 40 ? 'moderado' : 'seguro';

  const textos = { wms: `${wms} horas`, shelf: `${shelf} horas`, route: `${route} horas`, cargo: brl(cargo) };
  for (const [nome, texto] of Object.entries(textos)) {
    $(`${nome}Val`).textContent = texto;
    campos[nome].setAttribute('aria-valuetext', texto);
  }

  $('resultado').dataset.nivel = nivel;
  // Só reescreve o selo quando muda, para o leitor de tela não repetir a cada passo.
  if ($('riskBadge').textContent !== niveis[nivel][0]) $('riskBadge').textContent = niveis[nivel][0];
  $('acaoText').textContent = niveis[nivel][1];
  $('probText').textContent = `${prob}%`;
  $('lossText').textContent = brl(Math.round(cargo * (prob / 100)));
  $('lifeUsedText').textContent = `${horas}h / ${shelf}h (${consumo}%)`;
  $('lifeBar').style.width = `${consumo}%`;

  botoesCenario.forEach((botao) => {
    const ativo = Object.entries(cenarios[botao.dataset.cenario]).every(([k, v]) => Number(campos[k].value) === v);
    botao.setAttribute('aria-pressed', String(ativo));
  });
}

Object.values(campos).forEach((el) => el.addEventListener('input', simular));
botoesCenario.forEach((botao) => botao.addEventListener('click', () => {
  for (const [k, v] of Object.entries(cenarios[botao.dataset.cenario])) campos[k].value = v;
  simular();
}));
simular();

/* Foto: usa ./hackathon.jpg e permite testar uma foto local, sem enviar nada */
const PADRAO = './hackathon.jpg';
const MAX_BYTES = 5 * 1024 * 1024;
const TIPOS = ['image/jpeg', 'image/png', 'image/webp'];
const AJUDA = $('photoStatus').textContent;
const foto = $('eventPhoto');
let temPadrao = false;

function mostrar(src) {
  foto.hidden = !src;
  $('photoPlaceholder').hidden = Boolean(src);
  if (src) foto.src = src;
  else foto.removeAttribute('src');
}

function restaurar(mensagem = AJUDA) {
  mostrar(temPadrao ? PADRAO : null);
  $('photoInput').value = '';
  $('photoReset').hidden = true;
  $('photoStatus').textContent = mensagem;
}

const teste = new Image();
teste.onload = () => {
  temPadrao = true;
  if ($('photoReset').hidden) mostrar(PADRAO);
};
teste.src = PADRAO;

$('photoInput').addEventListener('change', (e) => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  const tamanho = `${(arquivo.size / 1024 / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} MB`;
  if (!TIPOS.includes(arquivo.type)) return restaurar(`“${arquivo.name}” não foi aceito: use JPG, PNG ou WebP.`);
  if (arquivo.size > MAX_BYTES) return restaurar(`“${arquivo.name}” tem ${tamanho}; o limite é 5 MB.`);

  const leitor = new FileReader();
  leitor.onload = () => {
    mostrar(leitor.result);
    $('photoReset').hidden = false;
    $('photoReset').textContent = temPadrao ? 'Restaurar ./hackathon.jpg' : 'Remover foto';
    $('photoStatus').textContent = `Prévia local: ${arquivo.name} (${tamanho}, formato válido).`;
  };
  leitor.readAsDataURL(arquivo);
});
foto.addEventListener('error', () => {
  if (foto.src.startsWith('data:')) restaurar('Não foi possível ler essa imagem. Tente outro arquivo.');
});
$('photoReset').addEventListener('click', () => { restaurar(); $('photoInput').focus(); });
