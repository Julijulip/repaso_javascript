// retornara una promesa
function obtenerDoble(numero) {

    // se crea una nueva promesaa
    return new Promise(function (resolve) {

        setTimeout(function () {

            resolve(numero * 2);

        }, 200);

    });
}


// funcion async que usa await
async function calcularDoble() {

    let numero = parseFloat(document.getElementById("numero").value);

    let resultado = await obtenerDoble(numero);

    // mostrar resultado
    document.getElementById("resultado").innerText =
        "El doble es: " + resultado;
}
