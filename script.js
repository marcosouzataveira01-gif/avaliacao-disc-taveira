const questions = [
  [["Entusiasta", "I"], ["Ousado", "D"], ["Diplomático", "S"], ["Preciso", "C"]],
  [["Cauteloso", "C"], ["Determinado", "D"], ["Convincente", "I"], ["Tranquilo", "S"]],
  [["Amigável", "I"], ["Exato", "C"], ["Franco", "D"], ["Paciente", "S"]],
  [["Comunicativo", "I"], ["Controlado", "C"], ["Convencional", "S"], ["Decisivo", "D"]],
  [["Aventureiro", "D"], ["Persuasivo", "I"], ["Metódico", "C"], ["Estável", "S"]],
  [["Gentil", "S"], ["Independente", "D"], ["Sociável", "I"], ["Organizado", "C"]],
  [["Expressivo", "I"], ["Cuidadoso", "C"], ["Dominante", "D"], ["Sensível", "S"]],
  [["Firme", "D"], ["Atencioso", "S"], ["Animado", "I"], ["Disciplinado", "C"]],
  [["Reservado", "C"], ["Prestativo", "S"], ["Competitivo", "D"], ["Alegre", "I"]],
  [["Sistemático", "C"], ["Otimista", "I"], ["Persistente", "D"], ["Cooperativo", "S"]],
  [["Seguro", "D"], ["Inspirador", "I"], ["Compreensivo", "S"], ["Analítico", "C"]],
  [["Exigente", "D"], ["Leal", "S"], ["Carismático", "I"], ["Minucioso", "C"]],
  [["Conservador", "C"], ["Enérgico", "D"], ["Generoso", "S"], ["Espontâneo", "I"]],
  [["Rigoroso", "C"], ["Divertido", "I"], ["Resoluto", "D"], ["Calmo", "S"]],
  [["Popular", "I"], ["Reflexivo", "C"], ["Tenaz", "D"], ["Previsível", "S"]],
  [["Lógico", "C"], ["Audacioso", "D"], ["Acolhedor", "S"], ["Cativante", "I"]],
  [["Objetivo", "D"], ["Contagiante", "I"], ["Moderado", "S"], ["Criterioso", "C"]],
  [["Obediente", "S"], ["Investigativo", "C"], ["Pioneiro", "D"], ["Estimulante", "I"]],
  [["Responsável", "C"], ["Influente", "I"], ["Sereno", "S"], ["Direto", "D"]],
  [["Questionador", "D"], ["Encantador", "I"], ["Rotineiro", "S"], ["Perfeccionista", "C"]],
  [["Corajoso", "D"], ["Detalhista", "C"], ["Harmonioso", "S"], ["Empolgante", "I"]],
  [["Consistente", "S"], ["Eloquente", "I"], ["Investigador", "C"], ["Comandante", "D"]],
  [["Idealista", "I"], ["Ponderado", "S"], ["Agressivo", "D"], ["Normativo", "C"]],
  [["Precavido", "C"], ["Receptivo", "S"], ["Impulsionador", "D"], ["Motivador", "I"]],
];

const profiles = {
  D: {
    name: "Dominância",
    color: "var(--d)",
    description:
      "Você tende a agir com objetividade, rapidez e foco em resultados. Gosta de desafios, autonomia e decisões claras.",
  },
  I: {
    name: "Influência",
    color: "var(--i)",
    description:
      "Você tende a mobilizar pessoas com entusiasmo, comunicação e otimismo. Valoriza relações, visibilidade e colaboração.",
  },
  S: {
    name: "Estabilidade",
    color: "var(--s)",
    description:
      "Você tende a ser paciente, confiável e cooperativo. Valoriza harmonia, constância e relações construídas com calma.",
  },
  C: {
    name: "Conformidade",
    color: "var(--c)",
    description:
      "Você tende a analisar com cuidado, buscar precisão e seguir critérios de qualidade. Valoriza lógica, método e consistência.",
  },
};

const reportProfiles = {
  D: {
    title: "Direção, desafio e resultado",
    overview:
      "Seu comportamento tende a ganhar energia quando existe um objetivo claro, um obstáculo relevante ou uma decisão que precisa ser tomada. Você costuma observar o ambiente procurando o que precisa avançar, ser corrigido ou conquistado. A preferência é por autonomia, velocidade e espaço para agir.",
    strengths: [
      "Assumir responsabilidade e posicionar-se diante de situações difíceis.",
      "Transformar problemas em metas objetivas e mobilizar recursos para resolvê-los.",
      "Decidir com rapidez, sustentar pressão e manter foco na entrega.",
      "Questionar limites, buscar melhorias e estimular um ritmo mais competitivo.",
    ],
    relationships:
      "Nas relações, tende a demonstrar respeito por pessoas seguras, objetivas e competentes. Pode expressar cuidado por meio da solução de problemas, mais do que por longas conversas emocionais. Quando percebe lentidão, indecisão ou falta de compromisso, pode tornar a comunicação curta, exigente ou confrontadora.",
    decisions:
      "Sua tomada de decisão costuma priorizar impacto, prazo e viabilidade de execução. Há disposição para decidir com informações suficientes, mesmo sem ter todos os detalhes. Isso favorece agilidade, mas aumenta o risco de subestimar efeitos secundários, resistências da equipe ou variáveis que exigem análise mais paciente.",
    motivators: [
      "Desafios relevantes, autonomia e poder de decisão.",
      "Metas mensuráveis, progresso visível e reconhecimento por resultados.",
      "Ambientes dinâmicos, competitivos e com pouca burocracia desnecessária.",
    ],
    attention: [
      "Aumentar a pressão sobre os outros antes de verificar capacidade, contexto e prioridades.",
      "Confundir objetividade com dureza e reduzir o espaço para contribuições diferentes.",
      "Assumir riscos ou compromissos com velocidade maior do que a análise disponível.",
      "Concentrar-se tanto no resultado que reconhecimento, escuta e acompanhamento ficam em segundo plano.",
      "Acumular tensão, irritação e impaciência quando sente perda de controle.",
    ],
    communication: [
      "Declare o objetivo, o prazo e o critério de sucesso sem transformar toda conversa em cobrança.",
      "Faça ao menos duas perguntas antes de apresentar a solução ou decisão.",
      "Diferencie urgência real de preferência pessoal por velocidade.",
    ],
  },
  I: {
    title: "Conexão, influência e entusiasmo",
    overview:
      "Seu comportamento tende a se expandir por meio das relações, da troca de ideias e da possibilidade de mobilizar pessoas. Você costuma perceber oportunidades, criar movimento e tornar o ambiente mais aberto. A expressão verbal, o entusiasmo e a espontaneidade são recursos centrais.",
    strengths: [
      "Criar vínculos rapidamente e favorecer ambientes mais leves e participativos.",
      "Comunicar ideias com energia, persuasão e visão positiva.",
      "Engajar pessoas, estimular criatividade e ampliar redes de relacionamento.",
      "Adaptar a linguagem ao público e gerar disposição para novos projetos.",
    ],
    relationships:
      "Nas relações, tende a valorizar receptividade, liberdade de expressão e reconhecimento. Frequentemente pensa falando e encontra clareza durante a interação. Pode interpretar silêncio, excesso de formalidade ou respostas muito técnicas como desinteresse, mesmo quando o outro apenas possui um estilo mais reservado.",
    decisions:
      "Sua decisão costuma considerar possibilidades, pessoas envolvidas e entusiasmo com a ideia. Pode perceber rapidamente o potencial de uma oportunidade, mas precisa de mecanismos para verificar detalhes, custos, prazos e compromissos antes de confirmar uma escolha.",
    motivators: [
      "Contato com pessoas, visibilidade e liberdade para criar.",
      "Reconhecimento, variedade e ambientes emocionalmente positivos.",
      "Projetos nos quais possa comunicar, inspirar e gerar adesão.",
    ],
    attention: [
      "Assumir compromissos no entusiasmo e perder consistência durante a execução.",
      "Falar mais do que escutar ou suavizar excessivamente informações difíceis.",
      "Dispersar energia entre muitas ideias, pessoas e prioridades concorrentes.",
      "Buscar aprovação e evitar conversas que possam gerar rejeição ou desconforto.",
      "Subestimar rotinas, registros e detalhes necessários para sustentar o resultado.",
    ],
    communication: [
      "Conclua conversas importantes com responsáveis, datas e próximos passos registrados.",
      "Pratique pausas e perguntas de aprofundamento antes de responder.",
      "Separe o potencial inspirador de uma ideia das evidências que confirmam sua viabilidade.",
    ],
  },
  S: {
    title: "Constância, cooperação e segurança",
    overview:
      "Seu comportamento tende a buscar continuidade, relações confiáveis e um ritmo que permita consistência. Você costuma observar o impacto das mudanças sobre as pessoas e oferece estabilidade ao ambiente. A paciência, a disponibilidade e a capacidade de sustentar processos são recursos importantes.",
    strengths: [
      "Construir confiança por meio de presença, lealdade e previsibilidade.",
      "Escutar com atenção, cooperar e reduzir tensões entre pessoas.",
      "Manter qualidade e constância em atividades de médio e longo prazo.",
      "Apoiar mudanças quando existe clareza, preparação e segurança relacional.",
    ],
    relationships:
      "Nas relações, tende a valorizar respeito, continuidade e reciprocidade. Pode perceber necessidades que não foram verbalizadas e oferecer suporte sem chamar atenção para si. Em contrapartida, pode guardar incômodos por muito tempo para preservar a harmonia, fazendo com que o limite apareça apenas quando o desgaste já está elevado.",
    decisions:
      "Sua decisão tende a ser cuidadosa, considerando experiências anteriores, riscos para as pessoas e estabilidade futura. Prefere tempo para compreender a mudança e pode adiar escolhas quando existem conflitos, informações ambíguas ou pressão excessiva.",
    motivators: [
      "Ambientes confiáveis, relações respeitosas e expectativas estáveis.",
      "Tempo adequado para aprender, adaptar-se e realizar com consistência.",
      "Trabalho colaborativo no qual sua contribuição seja reconhecida com sinceridade.",
    ],
    attention: [
      "Aceitar demandas para evitar conflito e depois carregar sobrecarga silenciosa.",
      "Manter processos conhecidos mesmo quando já perderam eficiência.",
      "Adiar posicionamentos difíceis e comunicar limites tarde demais.",
      "Interpretar mudanças rápidas como ameaça antes de explorar seus benefícios.",
      "Priorizar as necessidades dos outros a ponto de reduzir sua própria visibilidade.",
    ],
    communication: [
      "Expresse discordâncias enquanto ainda são pequenas e administráveis.",
      "Peça contexto, etapas e apoio para mudanças, sem esperar certeza absoluta.",
      "Transforme disponibilidade em acordos claros sobre limite, prazo e responsabilidade.",
    ],
  },
  C: {
    title: "Qualidade, análise e precisão",
    overview:
      "Seu comportamento tende a buscar coerência, critérios claros e segurança baseada em evidências. Você costuma analisar antes de agir, identificar inconsistências e elevar o padrão de qualidade. Método, lógica e domínio técnico são fontes importantes de confiança.",
    strengths: [
      "Analisar cenários com profundidade e identificar riscos pouco visíveis.",
      "Organizar informações, estruturar processos e preservar padrões de qualidade.",
      "Tomar decisões responsáveis, sustentadas por critérios e evidências.",
      "Trabalhar com concentração, precisão e compromisso com o que foi acordado.",
    ],
    relationships:
      "Nas relações, tende a demonstrar respeito por meio da competência, da correção e da confiabilidade. Pode ser mais reservado até compreender o contexto e confiar nas pessoas. Quando percebe imprecisão, improviso ou argumentos frágeis, pode tornar-se crítico, distante ou excessivamente detalhista.",
    decisions:
      "Sua decisão costuma comparar dados, riscos, precedentes e consequências. Isso favorece escolhas consistentes, especialmente em contextos técnicos. O ponto de atenção aparece quando a busca pela melhor resposta impede uma resposta suficientemente boa no tempo disponível.",
    motivators: [
      "Critérios objetivos, autonomia técnica e expectativas bem definidas.",
      "Tempo para analisar, organizar e entregar com qualidade.",
      "Ambientes profissionais nos quais precisão e conhecimento sejam valorizados.",
    ],
    attention: [
      "Aumentar o nível de exigência quando sente insegurança ou falta de informação.",
      "Adiar decisões esperando dados completos que talvez nunca estejam disponíveis.",
      "Comunicar correções sem contextualizar impactos positivos ou reconhecer avanços.",
      "Assumir tarefas demais por receio de que outras pessoas não preservem o padrão.",
      "Usar análise e distanciamento como proteção diante de tensão emocional.",
    ],
    communication: [
      "Defina antecipadamente qual nível de qualidade é necessário para cada entrega.",
      "Apresente primeiro a conclusão e depois os dados que a sustentam.",
      "Troque perfeição por critérios de suficiência quando prazo e impacto exigirem agilidade.",
    ],
  },
};

const combinationInsights = {
  DI: "A combinação entre direção e influência produz um estilo expansivo, competitivo e mobilizador. Há tendência a acelerar decisões, convencer pessoas e abrir caminhos. O ganho está na força para iniciar movimentos; o cuidado está em não prometer além da capacidade, atropelar objeções ou perder interesse na fase de sustentação.",
  DS: "A combinação entre direção e estabilidade une foco em resultado com senso de responsabilidade pelas pessoas e pela continuidade. Você pode alternar firmeza e proteção. Em tensão, pode assumir tudo sozinho, controlar o ritmo e evitar expor vulnerabilidade.",
  DC: "A combinação entre direção e conformidade reúne cobrança por resultado e padrões elevados. É um estilo exigente, crítico e orientado a solução. Quando pressionado, pode tornar-se rígido, impaciente com erros e excessivamente controlador.",
  ID: "A combinação entre influência e direção favorece iniciativa social, persuasão e coragem para se expor. Você tende a conquistar adesão rapidamente. O desafio é manter escuta, disciplina e avaliação de risco quando o entusiasmo cresce.",
  IS: "A combinação entre influência e estabilidade cria um estilo acolhedor, relacional e agregador. Há talento para manter grupos conectados. Sob pressão, pode evitar conflitos, buscar aprovação e assumir mais compromissos do que consegue sustentar.",
  IC: "A combinação entre influência e conformidade mistura comunicação com necessidade de credibilidade e qualidade. Você pode alternar espontaneidade e autocobrança. Em tensão, tende a revisar demais o que comunica ou buscar validação antes de se posicionar.",
  SD: "A combinação entre estabilidade e direção produz persistência, proteção e firmeza crescente. Você tende a observar antes de agir, mas sustenta a decisão quando se compromete. O risco é acumular incômodo e depois reagir de modo mais intenso do que o contexto parecia indicar.",
  SI: "A combinação entre estabilidade e influência favorece empatia, cooperação e capacidade de criar pertencimento. Você tende a influenciar pela proximidade. Em tensão, pode esconder discordâncias para preservar vínculos e sentir desgaste por falta de reciprocidade.",
  SC: "A combinação entre estabilidade e conformidade cria um estilo cuidadoso, consistente e confiável. Você tende a preservar processos e evitar riscos desnecessários. O desafio é adaptar-se com velocidade e não transformar cautela em resistência silenciosa.",
  CD: "A combinação entre conformidade e direção reúne análise e assertividade. Você tende a querer estar tecnicamente seguro antes de assumir controle. Sob pressão, pode elevar a crítica, centralizar decisões e demonstrar pouca tolerância a improvisos.",
  CI: "A combinação entre conformidade e influência une precisão e capacidade de apresentação. Você pode traduzir assuntos complexos com credibilidade. Em tensão, pode oscilar entre querer aparecer e temer exposição ou julgamento.",
  CS: "A combinação entre conformidade e estabilidade favorece método, paciência e confiabilidade. Você tende a trabalhar com profundidade e continuidade. Sob pressão, pode recolher-se, revisar excessivamente e demorar a comunicar dificuldades.",
};

const screens = {
  intro: document.querySelector("#intro-screen"),
  quiz: document.querySelector("#quiz-screen"),
  result: document.querySelector("#result-screen"),
};

const introForm = document.querySelector("#intro-form");
const questionForm = document.querySelector("#question-form");
const wordOptions = document.querySelector("#word-options");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const questionError = document.querySelector("#question-error");
const backButton = document.querySelector("#back-button");
const restartButton = document.querySelector("#restart-button");
const emailButton = document.querySelector("#email-button");
const emailFeedback = document.querySelector("#email-feedback");
const pdfButton = document.querySelector("#pdf-button");
const phaseBadge = document.querySelector("#phase-badge");
const assessmentRecipient = "marcosouzataveira01@gmail.com";

let participant = { name: "", role: "" };
let currentQuestion = 0;
let currentPhase = "natural";
let naturalAnswers = Array(questions.length).fill(null);
let adaptedAnswers = Array(questions.length).fill(null);
let latestResult = null;

function getCurrentAnswers() {
  return currentPhase === "natural" ? naturalAnswers : adaptedAnswers;
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.classList.toggle("screen--active", key === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const saved = getCurrentAnswers()[currentQuestion];
  const isNatural = currentPhase === "natural";

  phaseBadge.textContent = isNatural
    ? "Etapa 1 · Perfil natural"
    : "Etapa 2 · Perfil adaptado";
  progressLabel.textContent = `Grupo ${currentQuestion + 1} de ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.querySelector("#quiz-title").textContent = isNatural
    ? "Como você age naturalmente?"
    : "Como você sente que precisa agir atualmente?";
  document.querySelector(".quiz-help").textContent = isNatural
    ? "Pense em sua forma mais espontânea, sem se limitar ao ambiente de trabalho."
    : "Pense nas exigências do seu contexto atual, especialmente profissional.";
  questionError.textContent = "";
  wordOptions.innerHTML = question
    .map(
      ([word, profile], index) => `
        <div class="word-row">
          <span class="word-label">${word}</span>
          <label class="radio-wrap" aria-label="${word} é mais parecida comigo">
            <input type="radio" name="most" value="${index}" data-profile="${profile}"
              ${saved?.most === index ? "checked" : ""}>
          </label>
          <label class="radio-wrap" aria-label="${word} é menos parecida comigo">
            <input type="radio" name="least" value="${index}" data-profile="${profile}"
              ${saved?.least === index ? "checked" : ""}>
          </label>
        </div>
      `,
    )
    .join("");

  const submitButton = questionForm.querySelector(".primary-button");
  submitButton.textContent = currentQuestion === questions.length - 1
    ? (isNatural ? "Iniciar perfil adaptado" : "Ver meu resultado")
    : "Continuar";
  backButton.setAttribute(
    "aria-label",
    currentQuestion === 0 && isNatural ? "Voltar ao início" : "Voltar ao grupo anterior",
  );
}

function preventSameChoice(event) {
  if (!event.target.matches('input[type="radio"]')) return;

  const otherName = event.target.name === "most" ? "least" : "most";
  const duplicate = questionForm.querySelector(
    `input[name="${otherName}"][value="${event.target.value}"]`,
  );
  if (duplicate?.checked) duplicate.checked = false;
  questionError.textContent = "";
}

function calculateScores(answerSet) {
  const raw = { D: 0, I: 0, S: 0, C: 0 };
  answerSet.forEach((answer, questionIndex) => {
    raw[questions[questionIndex][answer.most][1]] += 1;
    raw[questions[questionIndex][answer.least][1]] -= 1;
  });

  const minimum = Math.min(...Object.values(raw));
  const adjusted = Object.fromEntries(
    Object.entries(raw).map(([key, value]) => [key, value - minimum + 1]),
  );
  const total = Object.values(adjusted).reduce((sum, value) => sum + value, 0);

  return Object.fromEntries(
    Object.entries(adjusted).map(([key, value]) => [
      key,
      Math.round((value / total) * 100),
    ]),
  );
}

function renderResults() {
  const naturalScores = calculateScores(naturalAnswers);
  const adaptedScores = calculateScores(adaptedAnswers);
  const sorted = Object.entries(naturalScores).sort((a, b) => b[1] - a[1]);
  const [primaryKey] = sorted[0];
  const [secondaryKey] = sorted[1];
  const profile = profiles[primaryKey];
  const firstName = participant.name.trim().split(/\s+/)[0];

  document.querySelector("#result-summary").textContent =
    `${firstName}, seu estilo predominante é ${profile.name}.`;
  document.querySelector("#profile-letter").textContent = primaryKey;
  document.querySelector("#profile-letter").style.background = profile.color;
  document.querySelector("#profile-name").textContent = profile.name;
  document.querySelector("#profile-description").textContent = profile.description;
  document.querySelector("#result-chart").innerHTML = ["D", "I", "S", "C"]
    .map(
      (key) => `
        <div class="score-row">
          <span class="score-key" style="color: ${profiles[key].color}">${key}</span>
          <div class="score-track">
            <div class="score-fill score-fill--natural" style="width: ${naturalScores[key]}%; background: ${profiles[key].color}"></div>
            <div class="score-fill score-fill--adapted" style="width: ${adaptedScores[key]}%; background: ${profiles[key].color}"></div>
            <span class="score-labels">${naturalScores[key]}% · ${adaptedScores[key]}%</span>
          </div>
        </div>
      `,
    )
    .join("");
  renderAdaptationChart(naturalScores, adaptedScores);
  renderDetailedReport(naturalScores, adaptedScores, sorted, primaryKey, secondaryKey);
  latestResult = { naturalScores, adaptedScores, sorted };
  emailButton.disabled = false;
  emailButton.innerHTML = '<span aria-hidden="true">✉</span> Enviar por email';
  emailFeedback.textContent = "";
  showScreen("result");
}

function renderAdaptationChart(naturalScores, adaptedScores) {
  document.querySelector("#adaptation-chart").innerHTML = ["D", "I", "S", "C"]
    .map((key) => {
      const delta = adaptedScores[key] - naturalScores[key];
      const direction = delta > 1 ? "up" : delta < -1 ? "down" : "stable";
      const label = direction === "up"
        ? "mais exigido"
        : direction === "down"
          ? "menos usado"
          : "estável";
      return `
        <div class="adaptation-item adaptation-item--${direction}">
          <span class="adaptation-key" style="color:${profiles[key].color}">${key}</span>
          <span class="adaptation-value">${Math.abs(delta)} pts</span>
          <span class="adaptation-label">${label}</span>
        </div>
      `;
    })
    .join("");
}

function formatAnswerSummary(answerSet) {
  return answerSet
    .map((answer, index) => {
      const mostWord = questions[index][answer.most][0];
      const leastWord = questions[index][answer.least][0];
      return `Grupo ${index + 1}: MAIS = ${mostWord} | MENOS = ${leastWord}`;
    })
    .join("\n");
}

function appendDeliveryField(form, name, value) {
  const field = document.createElement("input");
  field.type = "hidden";
  field.name = name;
  field.value = value;
  form.appendChild(field);
}

function sendAssessmentEmail(naturalScores, adaptedScores, sorted) {
  const [primaryKey] = sorted[0];
  const [secondaryKey] = sorted[1];
  const form = document.createElement("form");
  form.method = "POST";
  form.action = `https://formsubmit.co/${assessmentRecipient}`;
  form.target = "email-delivery-frame";
  form.style.display = "none";

  appendDeliveryField(form, "_subject", `Nova Avaliação DISC - ${participant.name}`);
  appendDeliveryField(form, "_template", "table");
  appendDeliveryField(form, "_captcha", "false");
  appendDeliveryField(form, "Nome", participant.name);
  appendDeliveryField(form, "Cargo ou vaga", participant.role || "Não informado");
  appendDeliveryField(
    form,
    "Perfil predominante",
    `${profiles[primaryKey].name} com apoio de ${profiles[secondaryKey].name}`,
  );
  ["D", "I", "S", "C"].forEach((key) => {
    const delta = adaptedScores[key] - naturalScores[key];
    appendDeliveryField(form, `Natural ${key}`, `${naturalScores[key]}%`);
    appendDeliveryField(form, `Adaptado ${key}`, `${adaptedScores[key]}%`);
    appendDeliveryField(form, `Variação ${key}`, `${delta >= 0 ? "+" : ""}${delta} pontos`);
  });
  appendDeliveryField(
    form,
    "Respostas - perfil natural",
    formatAnswerSummary(naturalAnswers),
  );
  appendDeliveryField(
    form,
    "Respostas - perfil adaptado",
    formatAnswerSummary(adaptedAnswers),
  );
  appendDeliveryField(form, "Data de conclusão", new Date().toLocaleString("pt-BR"));
  document.body.appendChild(form);
  form.submit();
  window.setTimeout(() => form.remove(), 5000);
}

emailButton.addEventListener("click", () => {
  if (!latestResult || emailButton.disabled) return;

  emailButton.disabled = true;
  emailButton.textContent = "Enviando...";
  emailFeedback.textContent = "";
  sendAssessmentEmail(
    latestResult.naturalScores,
    latestResult.adaptedScores,
    latestResult.sorted,
  );

  window.setTimeout(() => {
    emailButton.textContent = "Enviado por email";
    emailFeedback.textContent =
      `Resultado encaminhado para ${assessmentRecipient}.`;
  }, 1200);
});

pdfButton.addEventListener("click", () => {
  const originalTitle = document.title;
  const safeName = participant.name.trim().replace(/\s+/g, "-") || "Participante";
  document.title = `Relatorio-DISC-${safeName}`;
  window.print();
  window.setTimeout(() => {
    document.title = originalTitle;
  }, 1000);
});

function renderDetailedReport(naturalScores, adaptedScores, sorted, primaryKey, secondaryKey) {
  const primary = reportProfiles[primaryKey];
  const secondary = reportProfiles[secondaryKey];
  const gap = sorted[0][1] - sorted[1][1];
  const spread = sorted[0][1] - sorted[3][1];
  const combination = combinationInsights[`${primaryKey}${secondaryKey}`];
  const firstName = participant.name.trim().split(/\s+/)[0];
  const deltas = Object.fromEntries(
    ["D", "I", "S", "C"].map((key) => [
      key,
      adaptedScores[key] - naturalScores[key],
    ]),
  );
  const [adaptationKey, adaptationDelta] = Object.entries(deltas)
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];

  let momentReading = `A maior diferença entre as duas etapas está em ${profiles[adaptationKey].name}: ${Math.abs(adaptationDelta)} pontos. `;
  if (Math.abs(adaptationDelta) <= 3) {
    momentReading +=
      "As curvas natural e adaptada estão próximas, sugerindo baixa necessidade percebida de mudança comportamental.";
  } else if (adaptationDelta > 0) {
    momentReading +=
      "O contexto atual parece pedir mais comportamentos associados a esse fator do que você tende a usar espontaneamente. Essa adaptação pode ampliar sua eficácia, mas, quando sustentada por muito tempo, também pode consumir energia adicional.";
  } else {
    momentReading +=
      "Você percebe a necessidade de conter parte desse estilo para atender ao ambiente. Essa redução pode ser estratégica, mas pode gerar frustração, autocontrole elevado ou sensação de pouca autenticidade quando excessiva.";
  }

  const lowerFactors = sorted.slice(2).map(([key]) => profiles[key].name).join(" e ");
  const report = document.querySelector("#detailed-report");
  report.innerHTML = `
    <div class="report-intro">
      <strong>Leitura do resultado:</strong> este relatório descreve tendências comportamentais
      associadas às respostas de ${firstName}. Ele apoia autoconhecimento e conversas de
      desenvolvimento, mas não é diagnóstico psicológico e não determina capacidade, caráter
      ou desempenho futuro.
    </div>

    <article class="report-section">
      <span class="report-kicker">Síntese comportamental</span>
      <h3>${primary.title}</h3>
      <p>${primary.overview}</p>
      <p>${combination}</p>
      <p>Os fatores ${lowerFactors} aparecem com menor intensidade relativa. Isso não significa ausência dessas capacidades; indica que elas podem exigir mais intenção, contexto favorável ou energia consciente para serem demonstradas.</p>
    </article>

    <article class="report-section report-section--moment">
      <span class="report-kicker">Leitura situacional</span>
      <h3>Como este perfil pode estar reagindo neste momento</h3>
      <p>${momentReading}</p>
      <p>Quando há cansaço, urgência ou sensação de perda de controle, a tendência é intensificar os comportamentos mais conhecidos. Para ${profiles[primaryKey].name}, isso pode significar: ${primary.attention.slice(0, 3).join("; ").toLowerCase()}.</p>
      <p>Observe três sinais concretos nas próximas semanas: mudanças no seu tom de comunicação, decisões tomadas com pressa ou adiadas, e o grau de energia necessário para lidar com pessoas e demandas. Esses sinais ajudam a diferenciar uma preferência natural de uma adaptação temporária ao contexto.</p>
      <div class="report-note">A curva natural representa como você descreve sua resposta espontânea. A curva adaptada representa como percebe que precisa agir atualmente. A distância entre elas indica esforço de adaptação percebido, não diagnóstico emocional ou clínico.</div>
    </article>

    <div class="report-grid">
      <article class="report-section">
        <span class="report-kicker">Recursos disponíveis</span>
        <h3>Potencialidades</h3>
        <ul class="report-list">${primary.strengths.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
      <article class="report-section">
        <span class="report-kicker">Fontes de energia</span>
        <h3>O que tende a motivar</h3>
        <ul class="report-list">${primary.motivators.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    </div>

    <article class="report-section">
      <span class="report-kicker">Interação</span>
      <h3>Relações interpessoais</h3>
      <p>${primary.relationships}</p>
      <p>O fator secundário ${profiles[secondaryKey].name} acrescenta uma necessidade complementar: ${secondary.relationships}</p>
    </article>

    <article class="report-section">
      <span class="report-kicker">Escolhas e prioridades</span>
      <h3>Tomada de decisão</h3>
      <p>${primary.decisions}</p>
      <p>Em decisões relevantes, vale equilibrar a velocidade e os critérios do fator principal com uma pergunta do fator secundário: “O que o meu estilo complementar percebe que ainda não foi considerado?”</p>
    </article>

    <article class="report-section report-section--attention">
      <span class="report-kicker">Sob pressão</span>
      <h3>Pontos de atenção e desenvolvimento</h3>
      <p>Os itens abaixo são possibilidades, não rótulos. Selecione apenas os que aparecem de forma repetida e têm impacto real no seu contexto.</p>
      <ul class="report-list">${primary.attention.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>

    <article class="report-section">
      <span class="report-kicker">Aplicação prática</span>
      <h3>Comunicação e plano de desenvolvimento</h3>
      <ul class="report-list">${primary.communication.map((item) => `<li>${item}</li>`).join("")}</ul>
      <p><strong>Próximo passo sugerido:</strong> escolha um comportamento para preservar, um para moderar e uma ação observável para praticar durante 30 dias. Peça feedback a duas pessoas que convivem com você em contextos diferentes e compare a percepção delas com este relatório.</p>
    </article>
  `;
}

introForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(introForm);
  participant = {
    name: data.get("name").trim(),
    role: data.get("role").trim(),
  };
  currentQuestion = 0;
  renderQuestion();
  showScreen("quiz");
});

wordOptions.addEventListener("change", preventSameChoice);

questionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(questionForm);
  const most = data.get("most");
  const least = data.get("least");

  if (most === null || least === null) {
    questionError.textContent = "Escolha uma palavra em MAIS e outra em MENOS.";
    return;
  }

  getCurrentAnswers()[currentQuestion] = {
    most: Number(most),
    least: Number(least),
  };

  if (currentQuestion === questions.length - 1) {
    if (currentPhase === "natural") {
      currentPhase = "adapted";
      currentQuestion = 0;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    renderResults();
    return;
  }

  currentQuestion += 1;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

backButton.addEventListener("click", () => {
  if (currentQuestion === 0) {
    if (currentPhase === "adapted") {
      currentPhase = "natural";
      currentQuestion = questions.length - 1;
      renderQuestion();
      return;
    }
    showScreen("intro");
    return;
  }
  currentQuestion -= 1;
  renderQuestion();
});

restartButton.addEventListener("click", () => {
  naturalAnswers = Array(questions.length).fill(null);
  adaptedAnswers = Array(questions.length).fill(null);
  currentQuestion = 0;
  currentPhase = "natural";
  latestResult = null;
  introForm.reset();
  emailButton.disabled = false;
  emailButton.innerHTML = '<span aria-hidden="true">✉</span> Enviar por email';
  emailFeedback.textContent = "";
  showScreen("intro");
});
