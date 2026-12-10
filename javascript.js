// ANATOMIA DO CICLO FOR: for (let i = 1; i <= 10; i++)
// Inicialização: cria a variável contadora e dá-lhe o valor inicial (let i = 1)
// Condição: o ciclo repete enquanto esta condição for verdadeira (i <= 10)
// Incremento: muda o contador no fim de cada volta (i++ soma 1)

// ---------- TABUADA ----------
// Cria a função tabuada, que é executada quando se clica no botão "Mostrar tabuada"
function tabuada() {
    // Vai buscar o texto escrito na caixa
    let valor = document.getElementById("numero").value;
    // Verifica se a caixa está vazia
    if (valor === "") {
        // Mostra uma mensagem na consola a pedir um número
        document.getElementById("consola").innerHTML = "Escreve um número primeiro.";
        // Termina a função (não faz a tabuada)
        return;
    // Fecha a verificação
    }
    // Converte o texto num número
    let numero = Number(valor);
    // Limpa a consola e escreve o título da tabuada
    document.getElementById("consola").innerHTML = "Tabuada do " + numero + "<br>";
    // Começa em 1, repete até 10 e soma 1 a cada volta
    for (let i = 1; i <= 10; i++) {
        // Acrescenta à consola a conta completa, por exemplo: 3 x 4 = 12
        document.getElementById("consola").innerHTML += numero + " x " + i + " = " + (numero * i) + "<br>";
    // Fecha o ciclo for
    }
// Fecha a função tabuada
}