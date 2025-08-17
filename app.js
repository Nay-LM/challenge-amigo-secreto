let amigos = [];

function adicionarAmigo() {
  let nome = document.getElementById("amigo").value;

  if (nome != "") {
    amigos.push(nome);
    document.getElementById("listaAmigos").innerHTML += "<li>" + nome + "</li>";
  } else {
    alert("Digite um nome válido!");
  }
  document.getElementById("amigo").value = "";
}
function sortearAmigo() {
  if (amigos.length >= 2) {
    let indice = Math.floor(Math.random() * amigos.length);
    document.getElementById("resultado").innerHTML = "<li>O amigo sorteado foi: " + amigos[indice] + "</li>";
  } else {
    alert("Adicione pelo menos 2 amigos!");
  }
}