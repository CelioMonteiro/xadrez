const tabuleiro = document.getElementById('tabuleiro');
const indicadorTurno = document.getElementById('turno');

let pecaSelecionada = null;
let casaSelecionada = null;
let turnoAtual = 'branco'; // 'branco' ou 'preto'

// Representação inicial do tabuleiro (Unicode das peças)
// Letras maiúsculas = Pretas, Minúsculas = Brancas
const estadoInicial = [
    ['♜','♞','♝','♛','♚','♝','♞','♜'],
    ['♟','♟','♟','♟','♟','♟','♟','♟'],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['♙','♙','♙','♙','♙','♙','♙','♙'],
    ['♖','♘','♗','♕','♔','♗','♘','♖']
];

// Lista de Unicode para controle de cor das peças
const pecasPretas = ['♜', '♞', '♝', '♛', '♚', '♟'];
const pecasBrancas = ['♖', '♘', '♗', '♕', '♔', '♙'];

// 1. Criar o Tabuleiro na Tela
function criarTabuleiro() {
    tabuleiro.innerHTML = '';
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const casa = document.createElement('div');
            casa.classList.add('casa');
            
            // Alternar cores das casas (xadrez)
            if ((r + c) % 2 === 0) {
                casa.classList.add('bege');
            } else {
                casa.classList.add('marrom');
            }

            // Guardar a posição na própria div
            casa.dataset.linha = r;
            casa.dataset.coluna = c;

            // Colocar a peça correspondente
            casa.innerText = estadoInicial[r][c];

            // Evento de clique
            casa.addEventListener('click', tratarClique);

            tabuleiro.appendChild(casa);
        }
    }
}

// 2. Gerenciar os Cliques
function tratarClique(e) {
    const casa = e.currentTarget;
    const peca = casa.innerText;
    const linha = parseInt(casa.dataset.linha);
    const coluna = parseInt(casa.dataset.coluna);

    // Identifica o dono da peça clicada
    const ehPecaBranca = pecasBrancas.includes(peca);
    const ehPecaPreta = pecesPretas = pecasPretas.includes(peca);

    // SE JÁ TEM UMA PEÇA SELECIONADA
    if (pecaSelecionada) {
        // Se clicou na mesma peça, cancela a seleção
        if (casa === casaSelecionada) {
            limparSelecao();
            return;
        }

        // Mover a peça (ou capturar)
        // Regra simples: não pode capturar a própria peça
        if ((turnoAtual === 'branco' && !ehPecaBranca) || (turnoAtual === 'preto' && !ehPecaPreta)) {
            
            // Atualiza o array lógico
            const lOrigem = parseInt(casaSelecionada.dataset.linha);
            const cOrigem = parseInt(casaSelecionada.dataset.coluna);
            
            estadoInicial[linha][coluna] = estadoInicial[lOrigem][cOrigem];
            estadoInicial[lOrigem][cOrigem] = '';

            // Alternar o turno
            turnoAtual = (turnoAtual === 'branco') ? 'preto' : 'branco';
            indicadorTurno.innerText = turnoAtual.charAt(0).toUpperCase() + turnoAtual.slice(1) + 's';

            limparSelecao();
            criarTabuleiro(); // Redesenha o tabuleiro atualizado
            return;
        }
    }

    // SE NÃO TEM PEÇA SELECIONADA (Tenta selecionar uma)
    if ((turnoAtual === 'branco' && ehPecaBranca) || (turnoAtual === 'preto' && ehPecaPreta)) {
        limparSelecao();
        pecaSelecionada = peca;
        casaSelecionada = casa;
        casa.classList.add('selecionada');
    }
}

function limparSelecao() {
    if (casaSelecionada) {
        casaSelecionada.classList.remove('selecionada');
    }
    pecaSelecionada = null;
    casaSelecionada = null;
}

// Inicializa o jogo
criarTabuleiro();
