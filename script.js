
const soma = () => {
    const primeiroValor = document.getElementById("primeiro-numero-input").value;
    const ultimoNumero = document.getElementById("ultimo-numero-input").value;

    const soma1 = Number(primeiroValor) + Number(ultimoNumero)

    console.log(`${soma1}`)
}

const subtracao = () => {
    const primeiroValor = document.getElementById("primeiro-numero-input").value;
    const ultimoNumero = document.getElementById("ultimo-numero-input").value;

    const soma2 = Number(primeiroValor) - Number(ultimoNumero)

    console.log(`${soma2}`)
}

const multiplicacao = () => {
    const primeiroValor = document.getElementById("primeiro-numero-input").value;
    const ultimoNumero = document.getElementById("ultimo-numero-input").value;

    const soma3 = Number(primeiroValor) * Number(ultimoNumero)

    console.log(`${soma3}`)
}

const divisao = () => {
    const primeiroValor = document.getElementById("primeiro-numero-input").value;
    const ultimoNumero = document.getElementById("ultimo-numero-input").value;

    const soma4 = Number(primeiroValor) / Number(ultimoNumero)

    console.log(`${soma4}`)
}

const resto = () => {
    const primeiroValor = document.getElementById("primeiro-numero-input").value;
    const ultimoNumero = document.getElementById("ultimo-numero-input").value;

    const soma5 = Number(primeiroValor) % Number(ultimoNumero)

    console.log(`${soma5}`)
}