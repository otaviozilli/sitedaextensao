let nomes = [];
let quantidadep = [];
let quantidaded = [];

function Registrar() {
    let nome = document.getElementById("nome").value;
    let produzidas = document.getElementById("quantidadep").value;
    let defeituosas = document.getElementById("quantidaded").value;

    if (nome == "" || produzidas == "" || defeituosas == "") {
        alert("Preencha todos os campos!");
        return;
    }

    produzidas = Number(produzidas);
    defeituosas = Number(defeituosas);

    if (!Number.isInteger(produzidas) || !Number.isInteger(defeituosas) ||produzidas < 0 ||defeituosas < 0 ||defeituosas > produzidas) {
        alert("Verifique as quantidades digitadas!");
        return;
    }
    nomes.push(nome);
    quantidadep.push(produzidas);
    quantidaded.push(defeituosas);

    document.getElementById("listaRegistros").innerHTML = "";

for (let i = 0; i < nomes.length; i++) {
    document.getElementById("listaRegistros").innerHTML += "Operador: " + nomes[i] + "<br>";
    document.getElementById("listaRegistros").innerHTML +="Produzidas: " + quantidadep[i] + "<br>";
    document.getElementById("listaRegistros").innerHTML +="Defeituosas: " + quantidaded[i] + "<br><br>";
}

    document.getElementById("nome").value = "";
    document.getElementById("quantidadep").value = "";
    document.getElementById("quantidaded").value = "";
}

function Analisar() {
    let totalProduzido = 0;
    let totalDefeituoso = 0;
    let totalAprovado = 0;
    let percentualDefeitos = 0;

    for (let i = 0; i < nomes.length; i++) {
        totalProduzido += quantidadep[i];
        totalDefeituoso += quantidaded[i];
    }

    totalAprovado = totalProduzido - totalDefeituoso;

    if (totalProduzido > 0) {
        percentualDefeitos = (totalDefeituoso / totalProduzido) * 100;
    }

    let meta = "";
    let qualidade = "";

    if (totalProduzido >= 500) {
        meta = "Meta de produção atingida!";
    } else {
        meta = "Meta de produção não atingida!";
    }

    if (percentualDefeitos <= 5) {
        qualidade = "Qualidade dentro do limite permitido.";
    } else {
        qualidade = "Alerta: índice de defeitos acima do limite!";
    }

    let resultado = document.getElementById("resultado");

    if (totalProduzido == 0) {
        resultado.innerHTML = "Nenhuma produção registrada.";
        return;
    }

   document.getElementById("resultado").innerHTML =
        "Total produzido: " + totalProduzido + "<br>" +
        "Total defeituoso: " + totalDefeituoso + "<br>" +
        "Total aprovado: " + totalAprovado + "<br>" +
        "Percentual de defeitos: " + percentualDefeitos.toFixed(2) + "%<br><br>" +
        meta + "<br>" +
        qualidade;
}