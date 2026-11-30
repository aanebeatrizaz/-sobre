// Lista das 8 amostras do laboratório em ordem crescente de dificuldade
const listaAmostras = [
  {
    nome: "Vaca",
    emoji: "🐄",
    nivel: "Nível 1: Básico",
    dica: "Passa o dia pastando e mastigando capim no campo.",
    tipoCorreto: "Herbívoro",
    explicacao: "A vaca é herbívora porque se alimenta exclusivamente de plantas, como capim, folhas e feno."
  },
  {
    nome: "Leão",
    emoji: "🦁",
    nivel: "Nível 1: Básico",
    dica: "Caça grandes animais na savana africana.",
    tipoCorreto: "Carnívoro",
    explicacao: "O leão é carnívoro porque sua dieta é formada apenas pela carne de outros animais, como zebras e antílopes."
  },
  {
    nome: "Porco",
    emoji: "🐖",
    nivel: "Nível 2: Intermediário",
    dica: "Come raízes, frutas, sementes e também pequenos insetos ou larvas.",
    tipoCorreto: "Onívoro",
    explicacao: "O porco é onívoro porque seu sistema digestivo aproveita tanto alimentos de origem vegetal quanto animal."
  },
  {
    nome: "Coelho",
    emoji: "🐇",
    nivel: "Nível 2: Intermediário",
    dica: "Tem dentes incisivos que crescem sempre para roer vegetais.",
    tipoCorreto: "Herbívoro",
    explicacao: "O coelho é herbívoro e come folhas, talos, raízes e ervas para obter energia."
  },
  {
    nome: "Tubarão-branco",
    emoji: "🦈",
    nivel: "Nível 2: Intermediário",
    dica: "Predador marinho com várias fileiras de dentes serrilhados.",
    tipoCorreto: "Carnívoro",
    explicacao: "O tubarão-branco é carnívoro e se alimenta de peixes, focas e outros animais marinhos."
  },
  {
    nome: "Urso-pardo",
    emoji: "🐻",
    nivel: "Nível 3: Desafio",
    dica: "Adora frutas silvestres e mel, mas também pesca salmões nos rios.",
    tipoCorreto: "Onívoro",
    explicacao: "Apesar do tamanho de predador, o urso-pardo é onívoro: grande parte da dieta dele vem de frutas e plantas, além de peixes."
  },
  {
    nome: "Tartaruga-verde",
    emoji: "🐢",
    nivel: "Nível 3: Desafio",
    dica: "Quando adulta, nada pelos oceanos procurando algas e gramas marinhas.",
    tipoCorreto: "Herbívoro",
    explicacao: "A tartaruga-verde adulta é uma das poucas tartarugas marinhas herbívoras, alimentando-se principalmente de algas."
  },
  {
    nome: "Guaxinim",
    emoji: "🦝",
    nivel: "Nível 3: Desafio",
    dica: "Muito adaptável: come frutas, nozes, ovos, rãs e pequenos peixes.",
    tipoCorreto: "Onívoro",
    explicacao: "O guaxinim é um típico onívoro oportunista, comendo o que encontra disponível entre vegetais e pequenos animais."
  }
];

// Variáveis que controlam o estado do jogo
let rodadaAtual = 0;
let pontos = 0;
let totalAcertos = 0;
let tempoInicio = 0;
const pontosPorAcerto = 10;
const pontuacaoMaxima = listaAmostras.length * pontosPorAcerto;

// Pegando os elementos da tela (HTML)
const telaInicial = document.getElementById("tela-inicial");
const telaJogo = document.getElementById("tela-jogo");
const telaFinal = document.getElementById("tela-final");

const textoRodada = document.getElementById("texto-rodada");
const textoPontos = document.getElementById("texto-pontos");
const barraProgresso = document.getElementById("barra-progresso");

const nivelAmostra = document.getElementById("nivel-amostra");
const emojiAnimal = document.getElementById("emoji-animal");
const nomeAnimal = document.getElementById("nome-animal");
const dicaAnimal = document.getElementById("dica-animal");

const botoesOpcao = document.querySelectorAll(".botao-opcao");
const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const explicacaoFeedback = document.getElementById("explicacao-feedback");

const botaoComecar = document.getElementById("botao-comecar");
const botaoProximo = document.getElementById("botao-proximo");
const botaoReiniciar = document.getElementById("botao-reiniciar");

const mensagemFinal = document.getElementById("mensagem-final");
const pontosFinais = document.getElementById("pontos-finais");
const acertosFinais = document.getElementById("acertos-finais");

// Função para avisar o portal sobre a altura atual da tela
function avisarAlturaPortal() {
  const alturaDocumento = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaDocumento }, "*");
}

// Função para iniciar ou reiniciar a partida
function iniciarJogo() {
  rodadaAtual = 0;
  pontos = 0;
  totalAcertos = 0;
  tempoInicio = Date.now();

  textoPontos.textContent = "0";
  telaInicial.classList.add("oculto");
  telaFinal.classList.add("oculto");
  telaJogo.classList.remove("oculto");

  mostrarRodada();
}

// Função que carrega o animal da rodada atual na tela
function mostrarRodada() {
  const amostra = listaAmostras[rodadaAtual];

  textoRodada.textContent = (rodadaAtual + 1) + " / " + listaAmostras.length;
  const porcentagem = ((rodadaAtual + 1) / listaAmostras.length) * 100;
  barraProgresso.style.width = porcentagem + "%";

  nivelAmostra.textContent = amostra.nivel;
  emojiAnimal.textContent = amostra.emoji;
  nomeAnimal.textContent = amostra.nome;
  dicaAnimal.textContent = amostra.dica;

  // Esconde a caixa de resposta e libera os 3 botões
  caixaFeedback.classList.add("oculto");
  caixaFeedback.classList.remove("acerto", "erro");

  botoesOpcao.forEach(function (botao) {
    botao.disabled = false;
  });

  if (rodadaAtual === listaAmostras.length - 1) {
    botaoProximo.textContent = "Ver Relatório Final";
  } else {
    botaoProximo.textContent = "Próxima Amostra";
  }

  avisarAlturaPortal();
}

// Função executada quando o jogador escolhe uma opção
function verificarResposta(tipoEscolhido) {
  const amostra = listaAmostras[rodadaAtual];
  const acertou = tipoEscolhido === amostra.tipoCorreto;

  // Trava os botões para não clicar duas vezes
  botoesOpcao.forEach(function (botao) {
    botao.disabled = true;
  });

  if (acertou) {
    pontos += pontosPorAcerto;
    totalAcertos += 1;
    textoPontos.textContent = pontos;
    caixaFeedback.classList.add("acerto");
    tituloFeedback.textContent = "✅ Análise correta! (+" + pontosPorAcerto + " pontos)";
  } else {
    caixaFeedback.classList.add("erro");
    tituloFeedback.textContent = "❌ Não foi dessa vez! Resposta certa: " + amostra.tipoCorreto;
  }

  explicacaoFeedback.textContent = amostra.explicacao;
  caixaFeedback.classList.remove("oculto");
  avisarAlturaPortal();
}

// Função para avançar para a próxima rodada ou encerrar o jogo
function avancarRodada() {
  rodadaAtual += 1;

  if (rodadaAtual < listaAmostras.length) {
    mostrarRodada();
  } else {
    finalizarJogo();
  }
}

// Função que mostra o resultado final e envia a pontuação ao portal
function finalizarJogo() {
  telaJogo.classList.add("oculto");
  telaFinal.classList.remove("oculto");

  pontosFinais.textContent = pontos + " / " + pontuacaoMaxima;
  acertosFinais.textContent = totalAcertos + " de " + listaAmostras.length;

  if (totalAcertos === listaAmostras.length) {
    mensagemFinal.textContent = "Excelente trabalho, cientista! Você acertou todas as amostras do laboratório.";
  } else if (totalAcertos >= 5) {
    mensagemFinal.textContent = "Muito bem! Você mandou super bem na classificação dos hábitos alimentares.";
  } else {
    mensagemFinal.textContent = "Bom esforço! Que tal fazer uma nova análise para treinar ainda mais?";
  }

  const tempoTotalMs = Date.now() - tempoInicio;

  // Envia o resultado final para o portal escolar
  window.parent.postMessage({
    type: "vrgame:finish",
    score: pontos,
    maxScore: pontuacaoMaxima,
    timeMs: tempoTotalMs,
    detail: { jogo: "missao-nutricao-animal" }
  }, "*");

  avisarAlturaPortal();
}

// Eventos de clique nos botões
botaoComecar.addEventListener("click", iniciarJogo);
botaoProximo.addEventListener("click", avancarRodada);
botaoReiniciar.addEventListener("click", iniciarJogo);

botoesOpcao.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const tipo = botao.getAttribute("data-tipo");
    verificarResposta(tipo);
  });
});

// Escuta mensagens enviadas pelo portal (tema claro/escuro e tela cheia)
window.addEventListener("message", function (evento) {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    document.documentElement.setAttribute("data-theme", dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    } else {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }
});

// Atualiza a altura se o tamanho da janela mudar
window.addEventListener("resize", avisarAlturaPortal);

// Avisa o portal assim que o jogo terminar de carregar
window.addEventListener("load", function () {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});