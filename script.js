// Obtém os elementos HTML onde o conteúdo será exibido
const textoHistoria = document.getElementById('texto-historia');
const botoesEscolha = document.getElementById('botoes-escolha');

// Define a estrutura da sua história em um objeto JavaScript
const estadosHistoria = {
    cabana: {
        texto: 'Você acorda em uma cabana escura e empoeirada. O ar é frio e pesado. Há duas portas à sua frente. Uma delas parece levar para um quarto, a outra para uma cozinha. Qual porta você escolhe?',
        opcoes: [
            { texto: 'Entrar no quarto.', proximoEstado: 'quarto' },
            { texto: 'Ir para a cozinha.', proximoEstado: 'cozinha' }
        ]
    },
    quarto: {
        texto: 'O quarto está bagunçado e cheio de móveis quebrados. No chão, você vê um urso de pelúcia velho e sujo. De repente, você ouve um rangido vindo do guarda-roupa. Você decide...',
        opcoes: [
            { texto: 'Abrir o guarda-roupa para investigar.', proximoEstado: 'guardaRoupa' },
            { texto: 'Ignorar o barulho e procurar uma saída.', proximoEstado: 'corredorEscuro' }
        ]
    },
    cozinha: {
        texto: 'A cozinha tem um cheiro estranho de carne podre. A pia está cheia de pratos sujos e mofados. Uma faca brilhante repousa na bancada. Você precisa decidir o que fazer.',
        opcoes: [
            { texto: 'Pegar a faca.', proximoEstado: 'faca' },
            { texto: 'Abrir a geladeira.', proximoEstado: 'geladeira' }
        ]
    },
    guardaRoupa: {
        texto: 'Você abre lentamente a porta do guarda-roupa. Seus olhos se acostumam à escuridão e você vê um boneco de palha pendurado. Ele tem olhos vazios e um sorriso assustador. Uma risada macabra ecoa na sua cabeça. Você se arrepende de ter aberto.',
        opcoes: [
            { texto: 'Voltar e procurar uma saída.', proximoEstado: 'corredorEscuro' }
        ]
    },
    corredorEscuro: {
        texto: 'Você escapa do quarto e encontra um corredor que se estende na escuridão. No fundo, você vê uma luz fraca. O que você faz?',
        opcoes: [
            { texto: 'Seguir a luz.', proximoEstado: 'finalFeliz' },
            { texto: 'Ficar no escuro.', proximoEstado: 'finalRuim' }
        ]
    },
    faca: {
        texto: 'Você pega a faca, sentindo o cabo frio e pesado em sua mão. De repente, a faca escorrega e você se corta profundamente. O sangramento não para. Fim de jogo.',
        opcoes: [
            { texto: 'Recomeçar', proximoEstado: 'cabana' }
        ]
    },
    geladeira: {
        texto: 'Ao abrir a geladeira, um ser esquelético salta de dentro dela. Seus olhos são buracos negros e ele te puxa para a escuridão da geladeira. Fim de jogo.',
        opcoes: [
            { texto: 'Recomeçar', proximoEstado: 'cabana' }
        ]
    },
    finalFeliz: {
        texto: 'Você segue a luz. Ela te leva a uma porta que se abre para o lado de fora. Você corre para a floresta e não olha para trás. Você escapou! Fim de jogo.',
        opcoes: [
            { texto: 'Recomeçar', proximoEstado: 'cabana' }
        ]
    },
    finalRuim: {
        texto: 'Você decide ficar no escuro. A escuridão te consome. Você ouve sussurros e sente mãos frias te puxando para o chão. Fim de jogo.',
        opcoes: [
            { texto: 'Recomeçar', proximoEstado: 'cabana' }
        ]
    }
};

// Função para iniciar ou atualizar o jogo
function iniciarJogo(estado) {
    // Limpa os botões de escolha
    while (botoesEscolha.firstChild) {
        botoesEscolha.removeChild(botoesEscolha.firstChild);
    }

    // Define o texto da história com base no estado atual
    textoHistoria.innerText = estadosHistoria[estado].texto;

    // Cria e exibe os botões de escolha
    estadosHistoria[estado].opcoes.forEach(opcao => {
        const botao = document.createElement('button');
        botao.innerText = opcao.texto;
        botao.addEventListener('click', () => iniciarJogo(opcao.proximoEstado));
        botoesEscolha.appendChild(botao);
    });
}

// Inicia o jogo no estado inicial
iniciarJogo('cabana');