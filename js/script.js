// Os eventos e as seleções iniciais já estão conectados.
// Investigue os comportamentos indicados nas pistas e complete a rotina.
const html = document.querySelector("html");
const botaoDesenvolvimento = document.querySelector(".app__card-button--modo-desenvolvimento");
const botaoProducao = document.querySelector(".app__card-button--modo-producao");
const mensagem = document.querySelector(".app__card-mensagem-modo");
const imagem = document.querySelector(".app__cArd-imagem-modo");
const botoes = document.querySelectorAll(".app__card-button");

function alterarModo(modo) {
  let texto; // Variável para armazenar o texto da mensagem
  let botaoSelecionado; // Variável para armazenar o botão selecionado

  botoes.forEach((botao) => {
    botao.classList.remove("active");
  });

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
  }

  mensagem.textContent += " " + texto;
  botaoSelecionado.classList.add("ativo");

  // A COMPLETAR: atualizar a imagem e seu texto alternativo conforme o modo.
  // Arquivos disponíveis: img/desenvolvimento.svg e img/producao.svg.
}

botaoDesenvolvimento.addEventListener("click", () => {
  alterarModo("modo-desenvolvimento");
  botaoDesenvolvimento.classList.add("active")
});

botaoProducao.addEventListener("click", () => {
  alterarModo("modo-producao");
  botaoProducao.classList.add("active");
});
