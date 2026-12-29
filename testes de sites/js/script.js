const cartoes = document.querySelectorAll('.cartao');
const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalTexto = document.getElementById('modal-texto');
const modalBotao = document.getElementById('modal-botao');
const modalFechar = document.getElementById('modal-fechar');

const historinhas = [
  { titulo: 'Capítulo 1 — A biblioteca', texto: 'Tudo começou na biblioteca. Naquele dia, eu estava um pouco mal. Não era um dia bom pra mim. Mas foi ali, naquele lugar, que eu conheci você. E conhecer você melhorou meu dia 100%.\n\nEu lembro de você sentada na mesa. Lembro da conversa acontecendo, e no meio dela, você me passou seu Instagram. Sua amiga também me passou o dela. Mas, pra mim, foi você. Foi você que melhorou meu dia.\n\nO seu jeito de conversar. O seu jeito de falar. Foi isso que ficou na minha cabeça depois daquele dia.\n\nAli, naquela biblioteca, foi o começo de uma grande amizade. O começo de tudo.' },
  { titulo: 'Capítulo 2 — Sua casa', texto: 'Você me chamou pra ir na sua casa, e eu fui. Foi a primeira vez que eu fui lá.\n\nEu até errei o caminho. Fui parar longe, bem depois da entrada da sua rua. Mas cheguei.\n\nA gente ficou na área, conversando. Foi bem legal estar ali com você.\n\nLembro que eu falei algo pra você. Eu sei bem o que eu falei, mas é melhor não lembrar, porque você chorou naquele dia. Eu me desculpei.\n\nMesmo assim, pra mim, foi um dia incrível. O dia que eu fui na sua casa pela primeira vez.' },
  { titulo: 'Capítulo 3 — O pedido', texto: 'Já fazia um tempo que eu estava gostando de você. Já fazia um tempo que eu tinha criado sentimentos por você.\n\nO pedido foi por mensagem. Você estava na casa da sua tia, e eu estava em casa. Eu mandei mensagem e comecei a me declarar pra você.\n\nLembro que você ficou surpresa. Mas você me disse que também gostava de mim.\n\nE foi ali que começou o nosso namoro.' },
  { titulo: 'Capítulo 4 — A semana das visitas', texto: 'Teve a semana que você ficou internada. E eu fui te visitar no meu horário de almoço.\n\nEu trabalhava até 1 hora da tarde pra poder ir te visitar. Mal almoçava, comia pouco, ansioso pra chegar logo e te ver.\n\nEu até comprei um ovo de Páscoa pra você. Mas depois eu comi, porque podia estragar, já que por causa da cirurgia você não podia comer.\n\nFoi a semana que eu mais te vi. Foi uma semana que me desgastou fisicamente, mas me fez bem emocionalmente.' },
  { titulo: 'Capítulo 5 — O término', texto: 'Teve o nosso término. O dia que a gente se distanciou de vez.\n\nFoi no dia do meu aniversário. Aquele dia foi horrível pra mim. Foi um dia que eu fiquei muito mal.\n\nPassei o dia querendo ficar sozinho, pensando em como eu podia me reconciliar com você. Porque o culpado fui eu, que acreditei nas histórias de terceiros.\n\nFoi o dia que a noite durou uma eternidade.' },
  { titulo: 'Capítulo 6 — O recomeço', texto: 'Esse capítulo ainda não aconteceu. Ele é só uma tentativa. A minha tentativa de recomeço.\n\nEu não quero apagar o que a gente viveu. Nem a biblioteca, nem a sua casa, nem o pedido, nem a semana que eu mais te vi. E nem o término. Tudo isso fez parte da nossa história, e eu aprendi com cada parte dela. Principalmente com a parte que eu errei.\n\nEu não quero voltar pro mesmo lugar. Se um dia a gente recomeçar, eu quero que seja diferente. Com mais conversa, mais verdade, e sem deixar história de terceiro entrar no meio da gente.\n\nEu fiz esse site pra você lembrar de tudo que a gente já foi. E pra saber que, da minha parte, ainda existe vontade de tentar de novo. Sem pressa, sem peso, no seu tempo.\n\nO começo de tudo foi naquela biblioteca. Quem sabe o recomeço não começa aqui.' },
];

let capituloAtual = 0;

cartoes.forEach((cartao, indice) => {
  cartao.addEventListener('click', (evento) => {
    evento.preventDefault();

    if (cartao.classList.contains('bloqueado')) {
      return;
    }

    capituloAtual = indice;
    modalTitulo.textContent = historinhas[indice].titulo;
    modalTexto.textContent = historinhas[indice].texto;
    modal.classList.add('aberto');
  });
});

modalBotao.addEventListener('click', () => {
  modal.classList.remove('aberto');

  const proximo = cartoes[capituloAtual + 1];
  if (proximo) {
    proximo.classList.remove('bloqueado');
  }
});

modalFechar.addEventListener('click', () => {
  modal.classList.remove('aberto');
});