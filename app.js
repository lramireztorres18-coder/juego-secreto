// control f = "//" para buscar el texto
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10; 

console.log (numeroSecreto);

function asignarTextoElemento (elemento, texto){
    let elementoTHML = document.querySelector(elemento);
    elementoTHML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

console.log (intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `acertaste el número secreto en: ${intentos} ${(intentos ===1) ? "vez" : "veces"} `);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento ("p", "el número secreto es menor");
        } else {
            asignarTextoElemento ("p", "el número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return; 
}

function limpiarCaja(){
   document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si ya sorteamos todos los numeros 
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los númenros posibles");
    } else {
        //si el numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1","juego del número secreto");
    asignarTextoElemento("p",`Indica un número de 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();``
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de itervalo de numeros
    // gnerar numero aleatorio
    // inicializar el numero de intetos 
    condicionesIniciales();
      //desabilidad boton nuevo juego
      document.querySelector("#reiniciar").setAttribute("disabled","true"); 
}

condicionesIniciales();