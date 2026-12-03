let pontos = 0;

const spanPontos = document.getElementById("pontos");
const divMensagem = document.getElementById("mensagem");
const btnLanche = document.getElementById("btn-lanche");
const btnBrincar = document.getElementById("btn-brincar");
const btnRecomecar = document.getElementById("btn-recomecar");

function atualizarJogo() {
  spanPontos.textContent = pontos;

  if (pontos >= 5) {
    divMensagem.textContent = "🎉 Seu bichinho está feliz!";
    btnLanche.disabled = true;
    btnBrincar.disabled = true;
  }
}

// 1. Dar um lanche (+1 ponto)
btnLanche.addEventListener("click", () => {
  pontos += 1;
  atualizarJogo();
});

// 2. Brincar (+2 pontos)
btnBrincar.addEventListener("click", () => {
  pontos += 2;
  atualizarJogo();
});

// 5. Recomeçar
btnRecomecar.addEventListener("click", () => {
  pontos = 0;
  spanPontos.textContent = pontos;
  divMensagem.textContent = "";
  btnLanche.disabled = false;
  btnBrincar.disabled = false;
});
