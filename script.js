const prompt = require("prompt-sync")({ sigint: true });
let qtdbarcos = 3; //quantidade de barcos para vitória
let limitJogadas = 10; //limite de jogadas
let acertospvitoria = 3; //quantidade de acertos para vitória
let campo = [
  [false, false, false, false, false],
  [false, false, false, false, false],
  [false, false, false, false, false],
  [false, false, false, false, false],
  [false, false, false, false, false],
];
// campo visivel para o jogador
let campoInterface = [
  [" ", "1", "2", "3", "4", "5"],
  ["1", "~", "~", "~", "~", "~"],
  ["2", "~", "~", "~", "~", "~"],
  ["3", "~", "~", "~", "~", "~"],
  ["4", "~", "~", "~", "~", "~"],
  ["5", "~", "~", "~", "~", "~"],
];

let pontos = 0; //contagem de acertos
let jogadas = 0; //contagem de jogadas

//função da tela de escolha de dificuldade
function dificuldade() {
  console.log("---------------------------");
  console.log("Escolha a dificuldade");
  console.log("---------------------------");
  console.log("1 - Facíl");
  console.log("2 - Mediana");
  console.log("3 - Dificíl");
  let escolhad = parseInt(prompt("Digite o número para fileira : "));
  if (escolhad == 1) {
    qtdbarcos = 10;
  }
  if (escolhad == 2) {
    qtdbarcos = 5;
  }
  if (escolhad == 3) {
    qtdbarcos = 5;
  }
  return qtdbarcos;
}
//função interface visual do jogo
function Interface() {
  console.log(campoInterface);
  console.log(
    `  Acertos ${pontos}/${acertospvitoria}  --  Jogadas ${jogadas}/${limitJogadas}`
  );
}
//função erro ao colocar escolher uma posição inexistente
function erroloc() {
  console.log("---------------------------");
  console.log("Essa localização não existe");
  console.log("Tente novamente");
  console.log("---------------------------");
  i--;
  jogadas--;
}

dificuldade();

//posição dos barcos
for (i = 1; i <= qtdbarcos; i++) {
  campo[Math.floor(Math.random() * 5)][Math.floor(Math.random() * 5)] = true;
}
//impreção da interface inicial
console.log("---------------------------");
console.log("Inicio de partida");
console.log("---------------------------");
Interface();
//escolha do jogador
for (i = 1; i <= limitJogadas; i++) {
  selecaofila = parseInt(prompt("Digite o número para fileira : ")) - 1;
  selecaocolun = parseInt(prompt("Digite o número para coluna : ")) - 1;
  jogadas++;

  //sistema de validação da opção
  if (selecaofila < 5) {
    if (selecaocolun < 5) {
      if (campo[selecaofila][selecaocolun] == false) {
        campoInterface[selecaofila + 1][selecaocolun + 1] = "x";
        campo[selecaofila][selecaocolun] = undefined;
        console.log("---------------------------");
        console.log("Tiro na água");
        console.log("---------------------------");
        i++;
        jogadas++;
      }
      if (campo[selecaofila][selecaocolun] == true) {
        campoInterface[selecaofila + 1][selecaocolun + 1] = "o";
        campo[selecaofila][selecaocolun] = undefined;
        console.log("---------------------------");
        console.log("Barco foi naufragado");
        console.log("---------------------------");
        pontos += 1;
        i++;
        jogadas++;
      }
      if (campo[selecaofila][selecaocolun] == undefined) {
        console.log("---------------------------");
        console.log("Essa posição já foi atacada");
        console.log("Tente novamente");
        console.log("---------------------------");
        i--;
        jogadas--;
      }
    } else {
      erroloc();
    }
  } else {
    erroloc();
  }

  //resultado da escolha
  Interface();
  // caso acerte todos barcos
  if (pontos >= acertospvitoria) {
    console.log("Você Ganhou");
    break;
  }
}

//caso não acerte todos
if (pontos < acertospvitoria) {
  console.log("Você Perdeu");
}
