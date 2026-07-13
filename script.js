let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");
let display = document.getElementById("timer");
let input = document.getElementById("input");
let tempo;
let intervallID=null;
let inPausa=false;

//start
start.addEventListener("click", function(){
    if(intervallID!==null) return; // se un timer è già attivo, impedisco di attivarne un altro
    if(!inPausa){ //se non sono in pausa significa che è una nuova partenza e quindi prendo il valore dall'input e se questo non è valido blocco l'avvio
        tempo=Number(input.value);    

        if (tempo <= 0 || isNaN(tempo)) {
            return;
        }   
    }

    inPausa=false;
    start.textContent = "Start";
    display.textContent= tempo;
    start.disabled = true;

    intervallID=setInterval(function(){
        if(tempo>0){
        tempo--;
        display.textContent=tempo;
        };

        if(tempo===0){
            display.textContent="Finito";
            clearInterval(intervallID);
            intervallID=null;

            start.disabled = false;

            setTimeout(function(){
                display.textContent=tempo;
                input.value = ""
            },2000);
        }
    },1000)
});

//stop
stop.addEventListener("click", function(){
    clearInterval(intervallID);
    intervallID=null;
    inPausa=true;
    start.textContent = "Resume";
    start.disabled = false;
});

//reset
reset.addEventListener("click", function(){
    clearInterval(intervallID);
    intervallID=null;
    tempo=0;
    display.textContent=tempo;
    input.value="";
    start.textContent = "Start";
});


input.addEventListener("keydown", function (e) {
    if (["e", "E", "+", "-", "."].includes(e.key)) {
        e.preventDefault();
    }
});

input.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        start.click();
    }

});