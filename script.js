const prompt = require("prompt-sync")({ sigint: true });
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

let pontos = 0;

//posição dos barcos
for (i = 1; i <= 3; i++) {
  campo[Math.floor(Math.random() * 5)][Math.floor(Math.random() * 5)] = true;
}
//impreção da interface inicial
console.log("---------------------------");
console.log("Inicio de partida");
console.log("---------------------------");
console.log(campoInterface);
console.log(`  Acertos 0/3  --  Jogadas 0/10`);

//escolha do jogador
for (i = 1; i <= 10; i++) {
  selecaofila = parseInt(prompt("Digite o número para fileira : ")) - 1;
  selecaocolun = parseInt(prompt("Digite o número para coluna : ")) - 1;
  //sistema de validação da opção
  if (selecaofila <= 5) {
    if (selecaocolun < 5) {
      if (campo[selecaofila][selecaocolun] == false) {
        campoInterface[selecaofila + 1][selecaocolun + 1] = "x";
        campo[selecaofila][selecaocolun] = undefined;
        console.log("---------------------------");
        console.log("Tiro na água");
        console.log("---------------------------");
        i++;
      }
      if (campo[selecaofila][selecaocolun] == true) {
        campoInterface[selecaofila + 1][selecaocolun + 1] = "o";
        campo[selecaofila][selecaocolun] = undefined;
        console.log("---------------------------");
        console.log("Barco foi naufragado");
        console.log("---------------------------");
        pontos += 1;
        i++;
      }
      if (campo[selecaofila][selecaocolun] == undefined) {
        console.log("---------------------------");
        console.log("Essa posição já foi atacada");
        console.log("Tente novamente");
        console.log("---------------------------");
        i--;
      }
    } else {
      console.log("---------------------------");
      console.log("Essa localização não existe");
      console.log("Tente novamente");
      console.log("---------------------------");
      i--;
    }
  } else {
    console.log("---------------------------");
    console.log("Essa localização não existe");
    console.log("Tente novamente");
    console.log("---------------------------");
    i--;
  }

  //resultado da escolha
  console.log(campoInterface);
  console.log(`  Acertos ${pontos}/3  --  Jogadas ${i}/10`);
  // caso acerte todos barcos
  if (pontos >= 3) {
    console.log("Você Ganhou");
    break;
  }
}

//caso não acerte todos
if (pontos < 3) {
  console.log("Você Perdeu");
}
