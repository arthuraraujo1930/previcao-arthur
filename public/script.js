const cliquenobotao =() =>{
let cidade = document.querySelector(".input-cidade").value

if(!cidade){
    alert("Digite uma cidade");
    return;
}

buscarcidade(cidade);
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&lang=(pt-br)&units=metric

async function buscarcidade(cidade) {
    try{
        const resposta = await fetch(`api/previsao?cidade=${cidade}`);
        const dados = await resposta.json();

    if(resposta.status !== 200){
        alert("erro", (dados.erro || "cidade não encontrada"));
        return;
    }

    colocarnatela(dados);

    }catch(erro){
        alert("Erro ao conectar ao servidor")
        console.erro(erro)
    }
        
        
}

function colocarnatela(dados){
    document.querySelector(".nome-cidade").innerHTML = dados.name;
    document.querySelector(".temp-cidade").innerHTML = dados.main.temp;
    document.querySelector(".desc-cidade").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade-cidade").innerHTML = dados.main.humidity;

    document.querySelector(".img"), src = "https://openweathermap.org/img/vn" + 
    dados.weather[0].icon + ".png";
}