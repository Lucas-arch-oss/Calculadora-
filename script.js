function add(valor) {
    document.getElementById("display").value += valor;
}

function limpar() {
    document.getElementById("display").value = "";
}

function calcular() {
    let resultado = document.getElementById("display").value;

    try {
        document.getElementById("display").value = eval(resultado);
    } catch {
        document.getElementById("display").value = "Erro";
    }
}
