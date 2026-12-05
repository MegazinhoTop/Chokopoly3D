const main = document.querySelector("#main");
const form = document.getElementById("form-1");
const aceito = document.getElementById("aceito-1");
const enviar = document.getElementById("enviar-1");
const aviso = document.getElementById("aviso-1");
let permissao = false;
let index_de_perm = 0;

if (main) {
  console.log("Entrou no site!!");
};

form.addEventListener("submit", (envio) => {
  envio.preventDefault();
  alert("Você Marcou!");
  if (permissao) {return};
  if (aceito.checked) {
    aviso.textContent = "Muito obrigado, agora você pode utilizar nosso site a vontade!";
    permissao = true;
    aceito.disabled = true;
    enviar.disabled = true;
  }else {
    index_de_perm += 1;
    if (index_de_perm <= 4) {
      aviso.textContent = "Você não marcou a caixinha!";
    }else {
      aviso.textContent = "Caralho?? apenas marca isso cara!";
    };
    permissao = false;
  };
});