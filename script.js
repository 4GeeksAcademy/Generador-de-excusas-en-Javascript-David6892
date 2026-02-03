let quien = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let accion = ['se comió', 'rompió', 'perdió'];
let que = ['mi tarea', 'mis llaves', 'mi coche'];
let cuando = ['antes de la clase', 'anoche', 'esta mañana'];

function generarExcusa() {
    let parteQuien = quien[Math.floor(Math.random() * quien.length)];
    let parteAccion = accion[Math.floor(Math.random() * accion.length)];
    let parteQue = que[Math.floor(Math.random() * que.length)];
    let parteCuando = cuando[Math.floor(Math.random() * cuando.length)];

    return `${parteQuien} ${parteAccion} ${parteQue} ${parteCuando}.`;
}

window.onload = function() {
    document.getElementById('excusa').innerText = generarExcusa();
};