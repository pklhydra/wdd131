// 2. Ano dinâmico no rodapé
const anoAtual = document.querySelector('#currentyear')
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

// 3. Data e hora da última modificação
const ultimaModificacao = document.querySelector('#lastModified')
if (ultimaModificacao) {
    ultimaModificacao.textContent = 'Última modificacao: ' + document.lastModified;
}

const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

// preencher o <select> na página formulario.html
const selectProduto = document.getElementById("produto");

if (selectProduto) {
    produtos.forEach((produto) => {
        const option = document.createElement("option");
        option.value = produto.id;
        option.textContent = produto.nome;
        selectProduto.appendChild(option);
    });
}


const contadorElemento = document.getElementById("contador");

if (contadorElemento) {
    let totalAvaliacoes = Number(window.localStorage.getItem("avaliacoes-ls")) || 0;
    totalAvaliacoes++;
    window.localStorage.setItem("avaliacoes-ls", totalAvaliacoes);
    contadorElemento.textContent = totalAvaliacoes;
}