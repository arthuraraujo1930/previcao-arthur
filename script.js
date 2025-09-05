let chave = "15f4c2a76c7f8e666d5c5bcdc8a1240f";

function cliquenobotao(){
let cidade = document.querySelector(".input-cidade").value

if(cidade === ""){
    console.log('em branco');
}else{
    buscarcidade(cidade);
}

//console.log(cidade);



buscarcidade(cidade);
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&lang=(pt-br)&units=metric

async function buscarcidade(cidade) {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" + 
        cidade +
        "&appid=" +
        chave +
        "&lang=(pt_br)&units=metric")
        .then(res => res.json())

        console.log(dados)
        console.log(dados.main.temp)
        console.log(dados.main.temp)
        //console.log(dados.main.)

        colocarnatela(dados);
        
        
}

function colocarnatela(dados){
    document.querySelector(".nome-cidade").innerHTML = dados.name;
    document.querySelector(".temp-cidade").innerHTML = dados.main.temp;
    document.querySelector(".desc-cidade").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade-cidade").innerHTML = dados.main.humidity;

    document.querySelector(".img"), src = "https://openweathermap.org/img/vn" + 
    dados.weather[0].icon + ".png";
}