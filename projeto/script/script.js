const ultimamod = document.querySelector('#ultimamod');
const direitos = document.querySelector('#direitos');

if (direitos) {
    direitos.textContent = `© Tofano Transportes ${new Date().getFullYear()} - Todos os direitos reservados`;
}

if (ultimamod) {
    ultimamod.textContent = `Última modificação ${document.lastModified}`;
}

const menuBtn = document.querySelector('#menu-btn');
const headerNav = document.querySelector('#header-nav');

if (menuBtn && headerNav) {
    const setMenuOpen = (isOpen) => {
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        headerNav.classList.toggle('is-open', isOpen);
    };

    menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
    });

    headerNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 675) {
            setMenuOpen(false);
        }
    });
}

const estados = [
    {
        nome: "São Paulo",
        sigla: "SP",
        regiao: "Sudeste",
        atendido: true
    },
    {
        nome: "Minas Gerais",
        sigla: "MG",
        regiao: "Sudeste",
        atendido: true
    },
    {
        nome: "Rio de Janeiro",
        sigla: "RJ",
        regiao: "Sudeste",
        atendido: false
    },
    {
        nome: "Paraná",
        sigla: "PR",
        regiao: "Sul",
        atendido: true
    },
    {
        nome: "Santa Catarina",
        sigla: "SC",
        regiao: "Sul",
        atendido: false
    }
];

function carregarEstados() {
    const select = document.querySelector("#estado");

    const opcoes = estados.map((estado) => {
        return `<option value="${estado.sigla}">${estado.nome}</option>`;
    });

    select.innerHTML += opcoes.join("");
}

function consultarEstado(event) {
    event.preventDefault();

    const select = document.querySelector("#estado");
    const resultado = document.querySelector("#resultado");

    const siglaSelecionada = select.value;

    if (siglaSelecionada === "") {
        resultado.textContent = "Selecione um estado para consultar.";
        return;
    }

    const estadoEncontrado = estados.find((estado) => {
        return estado.sigla === siglaSelecionada;
    });

    if (estadoEncontrado.atendido) {
        resultado.textContent = `Atendemos o estado de ${estadoEncontrado.nome}!`;
    } else {
        resultado.textContent = `Ainda não atendemos o estado de ${estadoEncontrado.nome}.`;
    }

    localStorage.setItem("ultimoEstado", siglaSelecionada);
}

function mostrarEstadosAtendidos() {
    const lista = document.querySelector("#lista-estados");

    const estadosAtendidos = estados.filter((estado) => {
        return estado.atendido === true;
    });

    estadosAtendidos.forEach((estado) => {
        lista.innerHTML += `<li>${estado.nome} (${estado.sigla})</li>`;
    });
}

function recuperarUltimaConsulta() {
    const select = document.querySelector("#estado");
    const ultimoEstado = localStorage.getItem("ultimoEstado");

    if (ultimoEstado && estados.some((estado) => estado.sigla === ultimoEstado)) {
        select.value = ultimoEstado;
    }
}

const formulario = document.querySelector("#form-consulta");
const selectEstado = document.querySelector("#estado");
const listaEstados = document.querySelector("#lista-estados");

if (formulario && selectEstado && listaEstados) {
    carregarEstados();
    mostrarEstadosAtendidos();
    recuperarUltimaConsulta();

    formulario.addEventListener("submit", consultarEstado);
}