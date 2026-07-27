const playerImgs = document.querySelectorAll(".player-options img");
const enemyImgs = document.querySelectorAll(".enemy-options img");

const resultado = document.getElementById("resultado");

const playerScoreEl = document.getElementById("playerScore");
const enemyScoreEl = document.getElementById("enemyScore");
const drawScoreEl = document.getElementById("drawScore");

const partidasEl = document.getElementById("partidas");
const vitoriasEl = document.getElementById("vitorias");
const derrotasEl = document.getElementById("derrotas");
const empatesEl = document.getElementById("empates");
const taxaEl = document.getElementById("taxa");


const opcoes = [
    "pedra",
    "papel",
    "tesoura"
];


const regras = {

    pedra:"tesoura",
    papel:"pedra",
    tesoura:"papel"

};


let placar = JSON.parse(
    localStorage.getItem("ppt-placar")
) || {

    player:0,
    enemy:0,
    draw:0,
    partidas:0

};



function salvar(){

    localStorage.setItem(
        "ppt-placar",
        JSON.stringify(placar)
    );

}



function atualizarPlacar(){

    playerScoreEl.textContent = placar.player;
    enemyScoreEl.textContent = placar.enemy;
    drawScoreEl.textContent = placar.draw;


    partidasEl.textContent = placar.partidas;
    vitoriasEl.textContent = placar.player;
    derrotasEl.textContent = placar.enemy;
    empatesEl.textContent = placar.draw;


    let taxa = 0;


    if(placar.partidas > 0){

        taxa = Math.round(
            placar.player / placar.partidas * 100
        );

    }


    taxaEl.textContent = taxa + "%";

}



function limparSelecao(){

    playerImgs.forEach(img=>{

        img.classList.remove("selecionado");
        img.style.opacity = .45;

    });


    enemyImgs.forEach(img=>{

        img.classList.remove("selecionado");
        img.style.opacity = .45;

    });

}



function animacao(callback){

    let contador = 0;


    const timer = setInterval(()=>{


        enemyImgs.forEach(img=>{

            img.classList.remove("selecionado");
            img.style.opacity = .45;

        });


        enemyImgs[contador].classList.add("selecionado");
        enemyImgs[contador].style.opacity = 1;


        contador++;


        if(contador >= enemyImgs.length){

            contador = 0;

        }


    },120);



    setTimeout(()=>{


        clearInterval(timer);


        enemyImgs.forEach(img=>{

            img.classList.remove("selecionado");
            img.style.opacity = .45;

        });


        callback();


    },1200);


}



function jogar(player){


    limparSelecao();



    playerImgs.forEach(img=>{


        if(img.dataset.opt === player){

            img.classList.add("selecionado");
            img.style.opacity = 1;

        }


    });



    resultado.className="";
    resultado.textContent="🤖 Pensando...";


    animacao(()=>{


        const indice = Math.floor(
            Math.random()*3
        );


        const enemy = opcoes[indice];



        enemyImgs[indice].classList.add(
            "selecionado"
        );

        enemyImgs[indice].style.opacity = 1;



        placar.partidas++;



        if(player === enemy){


            resultado.textContent =
            "🤝 Empate!";

            resultado.classList.add(
                "empate"
            );

            placar.draw++;


        }
        else if(regras[player] === enemy){


            resultado.textContent =
            "🎉 Você venceu!";

            resultado.classList.add(
                "ganhou"
            );

            placar.player++;


        }
        else{


            resultado.textContent =
            "💻 Computador venceu!";

            resultado.classList.add(
                "perdeu"
            );

            placar.enemy++;


        }



        salvar();

        atualizarPlacar();



    });


}



playerImgs.forEach(img=>{


    img.addEventListener(
        "click",
        ()=>{

            jogar(img.dataset.opt);

        }
    );


});




document
.getElementById("novoJogo")
.addEventListener("click",()=>{


    limparSelecao();


    resultado.className="";

    resultado.textContent =
    "Escolha uma opção";


});



document
.getElementById("resetar")
.addEventListener("click",()=>{


    const confirmar = confirm(
        "Deseja zerar o placar?"
    );


    if(confirmar){


        placar = {

            player:0,
            enemy:0,
            draw:0,
            partidas:0

        };


        salvar();

        atualizarPlacar();


        limparSelecao();


        resultado.className="";

        resultado.textContent =
        "Placar zerado";


    }


});



document
.getElementById("tema")
.addEventListener("click",()=>{


    document.body.classList.toggle(
        "light"
    );


    const botao =
    document.getElementById("tema");


    if(
        document.body.classList.contains("light")
    ){

        botao.textContent =
        "🌙 Tema Escuro";


    }else{


        botao.textContent =
        "☀️ Tema Claro";


    }


});



atualizarPlacar();

