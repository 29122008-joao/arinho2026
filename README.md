Descrição Geral do Projeto: Portal "Conexão Campo-Escola"
O projeto é uma plataforma digital educativa e interativa construída inteiramente com tecnologias web fundamentais (HTML5, CSS3 e JavaScript). O grande diferencial do portal é utilizar o Storytelling (aprendizagem baseada em histórias) e a Gamificação para criar uma ponte direta entre o conhecimento teórico da sala de aula e a realidade prática da produção rural. O utilizador acompanha a história de Alex, um jovem estudante que visita a fazenda dos avós e precisa tomar decisões estratégicas. Através desta jornada, o ecossistema aborda diretamente os três pilares do Programa Agrinho: Sustentabilidade, Empreendedorismo e Cidadania.

🧭 Explicação Passo a Passo do Portal (Como funciona)
Passo 1: A Entrada no Portal (Página Inicial)
Assim que o utilizador acede ao site (index.html), ele depara-se com uma interface acolhedora com tons que remetem à natureza. No topo da página, um Banner de Destaque convida imediatamente o estudante a iniciar o jogo. Logo abaixo, o site apresenta três cartões conceituais que resumem a importância de cada pilar do Agrinho para o futuro do campo.

Passo 2: O Simulador Agro-Sustentável (A Ferramenta Prática)
Ainda na página inicial, o utilizador encontra uma ferramenta interativa.

O utilizador digita o tamanho de uma propriedade ou de uma horta escolar em hectares.

Ao clicar em "Calcular Impacto", o JavaScript processa o dado e devolve três respostas imediatas por mês: a quantidade de litros de água que seriam economizados com rega inteligente, a percentagem de redução de desperdício e um texto que explica o impacto social daquela ação.

O objetivo do passo: Demonstrar como a matemática e a tecnologia da sala de aula geram eficiência financeira no campo.

Passo 3: A Transição para a Jornada (O Jogo Estilo Quizizz)
Ao clicar no botão de início, o portal redireciona o utilizador para a página do jogo (quiz.html). Em vez de lançar perguntas soltas e decoradas, o sistema carrega uma interface de jogo inspirada em plataformas de sucesso no ambiente escolar, como o Quizizz.

Passo 4: A Dinâmica dos Capítulos (Storytelling)
O jogo divide-se em 10 Capítulos. Cada capítulo exibe na tela um texto contextualizando um problema comum da rotina rural vivido pelo personagem Alex. Os temas evoluem de forma integrada:

Conservação do solo (Sustentabilidade)

Criação de cooperativas (Empreendedorismo)

Direitos e deveres rurais (Cidadania)

Irrigação e crise hídrica (Sustentabilidade)

Importância da agricultura familiar (Cidadania)

Preservação de polinizadores (Sustentabilidade)

Certificação de produtos orgânicos (Empreendedorismo)

Uso de tecnologia e internet das coisas (Empreendedorismo)

Logística reversa e descarte de materiais (Cidadania)

Comércio local e feiras direto ao consumidor (Empreendedorismo e Cidadania)

Passo 5: Resposta com Efeito Sonoro e Feedback Didático
Quando o jogador clica numa das opções:

O sistema ativa a Web Audio API do navegador e emite um som eletrónico de acerto (nota alta e alegre) ou de erro (nota grave de alerta).

A caixa de pergunta oculta-se e abre-se a Caixa de Feedback. Se o utilizador errou, o portal mostra o que ele escolheu em vermelho, aponta o correto em verde e exibe uma justificativa científica/didática completa explicando o porquê daquela ser a resposta ideal.

O objetivo do passo: Garantir que o jogo cumpra um papel pedagógico, onde o erro serve como ferramenta de descoberta.

Passo 6: Conclusão da Missão e Pontuação
Após responder à décima questão, o jogo soma os Pontos de Impacto (10 pontos por acerto) e exibe o painel de encerramento. O texto final felicita o jogador, mostrando que com o conhecimento partilhado, Alex conseguiu transformar a fazenda dos avós numa propriedade modelo de sustentabilidade e cidadania para a região, oferecendo um botão para regressar à home. 

🛠️ Detalhes da Arquitetura Técnica (Os 4 Arquivos)
Para defender o projeto, é importante explicar a função de cada arquivo técnico desenvolvido:

index.html: Funciona como a fundação do portal. É responsável por estruturar o esqueleto de texto, tabelas, caixas de entrada de dados e menus da página principal.

quiz.html: É a estrutura específica do jogo. Contém os recipientes vazios (<div>) que o JavaScript usa para injetar os textos da história a cada nova rodada sem precisar recarregar a página.

style.css: É a estética do projeto. Define o uso de tipografia moderna, garante que os botões mudem de cor ou tamanho suavemente ao passar o rato (hover), e organiza o código em Media Queries para garantir que o site abra perfeitamente num computador ou num telemóvel.

script.js: É o cérebro. Contém as variáveis de controlo de pontos, o banco de dados das 10 perguntas e as funções lógicas que interpretam as respostas e ativam as frequências de som direto nos altifalantes do aparelho. 
