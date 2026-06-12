// ==========================================
// PARTE 1: LÓGICA DA CALCULADORA (HOME)
// ==========================================
function calcularImpacto() {
    const hectares = parseFloat(document.getElementById('hectares').value);

    if (isNaN(hectares) || hectares <= 0) {
        alert("Por favor, insere um valor válido maior que zero.");
        return;
    }

    // Lógica matemática: baseado numa economia média de 15.000 litros de água por hectare/mês
    const aguaEconomizada = hectares * 15000;
    const reducaoDesperdicio = 35; 

    document.getElementById('litros-agua').innerText = aguaEconomizada.toLocaleString('pt-BR');
    document.getElementById('percentual-desperdicio').innerText = reducaoDesperdicio;

    let textoCidadania = "";
    if (hectares < 1) {
        textoCidadania = "Excelente para Hortas Escolares! Esta economia abastece a cantina com sustentabilidade.";
    } else {
        textoCidadania = "Grande Impacto! Com esta economia, a propriedade gera emprego verde e apoia a cooperativa local.";
    }
    
    document.getElementById('cidadania-texto').innerText = textoCidadania;
    document.getElementById('resultado').classList.remove('resultado-escondido');
}


// ==========================================
// PARTE 2: LÓGICA DO QUIZ COM STORYTELLING
// ==========================================

// Função que sintetiza bipes eletrónicos retro diretamente pelas colunas do dispositivo (sem arquivos de áudio externos)
function tocarSom(tipo) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        if (tipo === 'acerto') {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime);     // Nota C5
            oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // Nota E5
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.25);
        } else if (tipo === 'erro') {
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(160, audioCtx.currentTime);
            oscillator.frequency.setValueAtTime(110, audioCtx.currentTime + 0.12);
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.25);
        } else if (tipo === 'fim') {
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(392, audioCtx.currentTime);          // G4
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime + 0.15); // C5
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.35);
        }
    } catch(e) {
        console.log("Áudio não suportado ou bloqueado pelo navegador.");
    }
}

// Base de Dados com a Narrativa de Alex, as 10 Questões e as Justificativas
const perguntasQuiz = [
    {
        historia: "📖 CAPÍTULO 1: A Chegada à Fazenda. O Alex chega à fazenda dos seus avós para passar as férias e percebe que a terra de uma colina está a deslizar com as chuvas fortes (erosão), empobrecendo o solo. O avô pergunta o que devem fazer para salvar aquele pedaço de terra.",
        pergunta: "Qual prática ajuda a preservar o solo e evita a sua erosão e degradação?",
        opcoes: ["Uso excessivo de defensivos químicos sintéticos.", "Rotação de culturas e adoção do plantio direto.", "Queimar os restos vegetais após a colheita.", "Deixar o solo totalmente descoberto exposto ao tempo."],
        correta: 1,
        explicacao: "A rotação de culturas e o plantio direto criam uma proteção protetora natural sobre o solo. Revirar a terra ou deixá-la desprotegida faz com que a chuva leve embora todos os nutrientes fundamentais."
    },
    {
        historia: "📖 CAPÍTULO 2: O Desafio dos Preços. Na hora de vender as hortaliças colhidas, o avô do Alex reclama que os compradores da cidade pagam valores muito baixos e ele quase não consegue lucrar. O Alex decide propor uma ideia empreendedora inovadora para a região.",
        pergunta: "Como o empreendedorismo no campo ajuda os pequenos produtores agrícolas?",
        opcoes: ["Estimulando a união em cooperativas para venda direta justa.", "Incentivando o abandono definitivo do campo rumo às metrópoles.", "Produzindo apenas um único tipo de cultura sem inovação.", "Evitando usar redes sociais, computadores ou internet."],
        correta: 0,
        explicacao: "Criar ou participar numa cooperativa une as forças dos pequenos produtores. Juntos, eles conseguem transporte próprio e vendem em escala direto para escolas e mercados, eliminando intermediários abusivos."
    },
    {
        historia: "📖 CAPÍTULO 3: A Reunião Comunitária. À noite, a associação de moradores debate como melhorar a infraestrutura local e garantir que os jovens queiram continuar a viver e prosperar no campo. O Alex pede a palavra para falar sobre o papel social de cada um.",
        pergunta: "Exercer a cidadania no meio rural significa principalmente:",
        opcoes: ["Focar apenas no lucro individual ignorando as leis ambientais.", "Garantir direitos trabalhistas, preservar recursos e agir de forma cooperativa.", "Vender a propriedade e abster-se das decisões comunitárias.", "Utilizar a água dos rios locais sem qualquer tipo de controlo."],
        correta: 1,
        explicacao: "Cidadania é direitos e deveres. No campo, significa cumprir leis, respeitar a natureza que abastece as cidades e participar ativamente em melhorias que ajudem todos os moradores vizinhos."
    },
    {
        historia: "📖 CAPÍTULO 4: A Crise da Seca. Os dias ficam extremamente quentes e o ribeiro que cruza a propriedade começa a baixar rapidamente. A avó do Alex teme ficar sem água para regar os canteiros. O Alex corre a pesquisar um método de rega inteligente.",
        pergunta: "Qual sistema de irrigação economiza mais água na atividade agrícola?",
        opcoes: ["Inundação de canais abertos na terra.", "Aspersão tradicional de alta pressão.", "Gotejamento direcionado diretamente à raiz.", "Uso de mangueiras manuais comuns de jardim."],
        correta: 2,
        explicacao: "O gotejamento leva a água diretamente à base da raiz na dose exata. Isto reduz drasticamente a evaporação provocada pelo calor, poupando até 90% de água face a métodos tradicionais."
    },
    {
        historia: "📖 CAPÍTULO 5: Quem Alimenta a Sociedade? O Alex repara que as grandes propriedades vizinhas produzem apenas monoculturas para exportação, enquanto os seus avós cultivam feijão, alface, cenoura e ovos. Ele reflete sobre o papel da fazenda da sua família.",
        pergunta: "O que caracteriza a Agricultura Familiar e qual a sua importância?",
        opcoes: ["Grandes corporações internacionais a gerir os espaços cultivados.", "Propriedades geridas pela própria família, fornecendo a maioria dos alimentos frescos.", "Cultivos feitos exclusivamente dentro de laboratórios urbanos.", "Produção em massa focada unicamente na exportação de grãos de soja."],
        correta: 1,
        explicacao: "A agricultura familiar é um pilar de cidadania e soberania alimentar: fixa o homem na sua terra, dinamiza a economia do interior e enche as mesas locais com produtos frescos e nutritivos."
    },
    {
        historia: "📖 CAPÍTULO 6: O Sumiço do Zumbido. Ao passear pelo pomar, o Alex nota um silêncio estranho e a ausência completa de abelhas. As árvores estão a dar frutos muito pequenos. O avô conta que aplicaram um produto químico muito forte no vizinho.",
        pergunta: "Porque é que os polinizadores são cruciais para o agronegócio sustentável?",
        opcoes: ["Porque eles limpam mecanicamente as pragas das folhas.", "Porque realizam a polinização indispensável para a formação dos frutos.", "Porque espantam aves invasoras e insetos de grande porte.", "Eles não exercem qualquer função de relevo no ciclo agrícola."],
        correta: 1,
        explicacao: "As abelhas transportam o pólen entre as plantas. Sem este processo natural, a maioria das flores nunca se transformaria em alimento. Proteger a biodiversidade sustenta a produtividade da lavoura."
    },
    {
        historia: "📖 CAPÍTULO 7: O Valor da Saúde. Uma cliente habitual da cidade telefona a dizer que pagaria um preço muito superior se os alimentos produzidos tivessem uma garantia de serem livres de adubos químicos ou pesticidas. O Alex vê aí uma grande oportunidade.",
        pergunta: "O que define essencialmente um 'Produto Orgânico'?",
        opcoes: ["Alimentos criados através de modificação genética complexa.", "Alimentos cultivados com recurso a conservantes artificiais.", "Produtos produzidos de forma biológica, sem agrotóxicos ou adubos sintéticos.", "Cultivos efetuados unicamente em ambientes fechados com luz artificial."],
        correta: 2,
        explicacao: "Os cultivos orgânicos funcionam em harmonia com os ciclos biológicos. Esta certificação valoriza financeiramente o negócio (empreendedorismo) e protege o equilíbrio ecológico local."
    },
    {
        historia: "📖 CAPÍTULO 8: Tecnologia no Campo. O Alex quer sugerir aos avós a utilização de uma aplicação de telemóvel conectada a sensores para monitorizar o estado da terra, mas o avô resiste, achando que a tecnologia é apenas para jogos e distrações.",
        pergunta: "Qual o papel principal da tecnologia e inovação digital na agricultura moderna?",
        opcoes: ["Substituir a totalidade dos trabalhadores humanos pelas máquinas.", "Servir apenas de entretenimento nas pausas do trabalho.", "Monitorizar o clima e a humidade do solo em tempo real para evitar perdas.", "Nenhum, pois descaracteriza os métodos tradicionais de cultivo."],
        correta: 2,
        explicacao: "A chamada agricultura de precisão usa dados para evitar desperdícios: o produtor sabe exatamente quando regar ou nutrir a planta, aliando rentabilidade financeira a respeito ambiental."
    },
    {
        historia: "📖 CAPÍTULO 9: Organização do Galpão. Ao arrumar o pavilhão de ferramentas, o Alex depara-se com uma pilha de recipientes plásticos vazios acumulados num canto, trazendo riscos de contaminação caso ocorra algum derrame acidental.",
        pergunta: "O que representa o conceito de Logística Reversa no contexto rural?",
        opcoes: ["Devolver sementes ao fornecedor por simples arrependimento de compra.", "Recolher, armazenar e dar o destino correto às embalagens químicas vazias.", "Transportar as caixas de verduras em marcha-atrás nos veículos da fazenda.", "Vender produtos fora do prazo de validade com preços reduzidos."],
        correta: 1,
        explicacao: "Encaminhar as embalagens usadas para postos de recolha licenciados impede acidentes de saúde e poluição das águas subterrâneas da comunidade, sendo um ato de cidadania obrigatório por lei."
    },
    {
        historia: "📖 CAPÍTULO 10: O Sucesso na Feira. O grande dia chegou! A propriedade dos avós agora economiza água, monitoriza o solo e possui certificação de sustentabilidade. O Alex e os avós preparam uma banca na feira regional para vender a colheita direta.",
        pergunta: "Qual o impacto das feiras de produtores locais para a economia e cidadania?",
        opcoes: ["Fomentar a poluição urbana devido às longas rotas de distribuição.", "Fortalecer o comércio interno, oferecendo alimentos colhidos no dia e acessíveis.", "Reduzir o interesse da população em consumir produtos de origem vegetal.", "Acabar definitivamente com as grandes redes de supermercados globais."],
        correta: 1,
        explicacao: "As feiras criam um elo direto: encurtam distâncias (reduzindo a pegada de carbono do transporte) e garantem que o dinheiro circule no próprio município, valorizando quem trabalha na terra."
    }
];

let perguntaAtualIdx = 0;
let pontuacao = 0;

function iniciarQuiz() {
    perguntaAtualIdx = 0;
    pontuacao = 0;
    
    // Elementos da interface do jogo
    const telaFinal = document.getElementById('tela-final');
    const caixaPergunta = document.getElementById('caixa-pergunta');
    const caixaHistoria = document.getElementById('caixa-historia');
    
    if (telaFinal) telaFinal.classList.add('resultado-escondido');
    if (caixaPergunta) caixaPergunta.style.display = "block";
    if (caixaHistoria) caixaHistoria.style.display = "block";
    
    mostrarPergunta();
}

function mostrarPergunta() {
    const totalPerguntas = perguntasQuiz.length;
    
    if (perguntaAtualIdx >= totalPerguntas) {
        mostrarTelaFinal();
        return;
    }

    document.getElementById('caixa-feedback').classList.add('resultado-escondido');
    document.getElementById('caixa-pergunta').style.display = "block";

    document.getElementById('numero-pergunta').innerText = perguntaAtualIdx + 1;
    document.getElementById('pontuacao-atual').innerText = pontuacao;

    const dadosPergunta = perguntasQuiz[perguntaAtualIdx];
    
    document.getElementById('caixa-historia').innerText = dadosPergunta.historia;
    document.getElementById('texto-pergunta').innerText = dadosPergunta.pergunta;

    const containerOpcoes = document.getElementById('opcoes-resposta');
    containerOpcoes.innerHTML = "";

    dadosPergunta.opcoes.forEach((opcao, index) => {
        const botao = document.createElement('button');
        botao.innerText = opcao;
        botao.classList.add('btn-resposta');
        botao.onclick = () => verificarResposta(index);
        containerOpcoes.appendChild(botao);
    });
}

function verificarResposta(indiceEscolhido) {
    const dadosPergunta = perguntasQuiz[perguntaAtualIdx];
    
    const tituloFeedback = document.getElementById('titulo-feedback');
    const textoResposta = document.getElementById('texto-feedback-resposta');
    const textoExplicacao = document.getElementById('texto-explicacao');
    const caixaFeedback = document.getElementById('caixa-feedback');

    // Bloqueia interações adicionais com as opções atuais
    const botoes = document.querySelectorAll('.btn-resposta');
    botoes.forEach(b => b.disabled = true);

    if (indiceEscolhido === dadosPergunta.correta) {
        pontuacao += 10;
        tocarSom('acerto');
        tituloFeedback.innerText = "🎯 Excelente Escolha! O Alex aplicou a tua decisão:";
        tituloFeedback.style.color = "#2e7d32";
    } else {
        tocarSom('erro');
        tituloFeedback.innerText = "⚠️ Uma Decisão Complicada...";
        tituloFeedback.style.color = "#c62828";
    }

    textoResposta.innerHTML = `Opção sugerida ao Alex: <strong>"${dadosPergunta.opcoes[indiceEscolhido]}"</strong><br>
                               A solução recomendada seria: <span style="color:#2e7d32; font-weight:bold;">"${dadosPergunta.opcoes[dadosPergunta.correta]}"</span>`;

    textoExplicacao.innerText = dadosPergunta.explicacao;
    caixaFeedback.classList.remove('resultado-escondido');
}

function proximaPergunta() {
    perguntaAtualIdx++;
    mostrarPergunta();
}

function mostrarTelaFinal() {
    tocarSom('fim');
    document.getElementById('caixa-pergunta').style.display = "none";
    document.getElementById('caixa-historia').style.display = "none";
    document.getElementById('caixa-feedback').classList.add('resultado-escondido');
    document.getElementById('tela-final').classList.remove('resultado-escondido');
    document.getElementById('pontos-finais').innerText = pontuacao;
}