// Número do WhatsApp com DDI + DDD (só números). Confira se está correto!
const WHATSAPP = '5511915017182';

const moeda = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const itens = [...document.querySelectorAll('.item')].map(el => ({
  el,
  nome: el.dataset.name,
  preco: Number(el.dataset.price),
  qtd: 0
}));

const barra = document.getElementById('carrinho');
const enviar = document.getElementById('enviar');

// pontinhos entre nome e preço + botões de quantidade
itens.forEach(item => {
  const { el } = item;
  if (el.tagName === 'LI') {
    const pontos = document.createElement('span');
    pontos.className = 'pontos';
    el.insertBefore(pontos, el.querySelector('.preco'));
  }
  const ctrl = document.createElement('span');
  ctrl.className = 'qtd';
  ctrl.innerHTML =
    `<button type="button" aria-label="Tirar ${item.nome}">−</button>` +
    `<output aria-live="polite">0</output>` +
    `<button type="button" aria-label="Adicionar ${item.nome}">+</button>`;
  const [menos, mais] = ctrl.querySelectorAll('button');
  menos.addEventListener('click', () => mudar(item, -1));
  mais.addEventListener('click', () => mudar(item, 1));
  item.out = ctrl.querySelector('output');
  el.appendChild(ctrl);
});

function mudar(item, delta) {
  item.qtd = Math.max(0, item.qtd + delta);
  item.out.textContent = item.qtd;
  item.el.classList.toggle('ativo', item.qtd > 0);
  atualizar();
}

function atualizar() {
  const sel = itens.filter(i => i.qtd > 0);
  const n = sel.reduce((s, i) => s + i.qtd, 0);
  const total = sel.reduce((s, i) => s + i.qtd * i.preco, 0);
  barra.hidden = n === 0;
  document.getElementById('qtd').textContent = n + (n === 1 ? ' item' : ' itens');
  document.getElementById('total').textContent = moeda(total);

  const linhas = sel.map(i => `${i.qtd}x ${i.nome} (${moeda(i.qtd * i.preco)})`);
  const msg = `Olá! Quero fazer um pedido no Espetinhô dos Brothers:\n\n${linhas.join('\n')}\n\nTotal: ${moeda(total)}`;
  enviar.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

document.getElementById('limpar').addEventListener('click', () => {
  itens.forEach(i => { i.qtd = 0; i.out.textContent = 0; i.el.classList.remove('ativo'); });
  atualizar();
});

document.getElementById('zap-footer').href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de fazer um pedido.')}`;
