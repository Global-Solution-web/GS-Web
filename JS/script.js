// SLIDESHOW

const imagens = [
"./imagens/pexels-enginakyurt-27490567 (1).jpg",
"./imagens/pexels-zelch-30596893 (1).jpg",
"./imagens/pexels-katianaidenko-7321954.jpg"
];

let indice = 0;

setInterval(() => {

indice++;

if(indice >= imagens.length){
indice = 0;
}

document.getElementById("slide").src = imagens[indice];

},3000);


// QUIZ

function corrigirQuiz(){

let pontos = 0;

for(let i=1;i<=10;i++){

const resposta =
document.querySelector(`input[name="q${i}"]:checked`);

if(resposta && resposta.value==="certo"){
pontos++;
}

}

document.getElementById("resultado").innerHTML =
`Você acertou ${pontos} de 10 perguntas`;

}


// FORMULÁRIO

document.getElementById("formContato")
.addEventListener("submit", function(e){
    
e.preventDefault();

let nome =
document.getElementById("nome").value;

let email =
document.getElementById("email").value;

let mensagem =
document.getElementById("mensagem").value;

if(nome==="" || email==="" || mensagem===""){
alert("Preencha todos os campos!");
return;
}

alert("Formulário enviado com sucesso!");

});


// TEMAS

function trocarTema(tema) {
    document.body.classList.remove("tema1", "tema2", "tema3");
    document.body.classList.add(tema);
}