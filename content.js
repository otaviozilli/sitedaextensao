
// ==========================================
// ESTADO DAS CONFIGURAÇÕES
// ==========================================

let configuracoes = {
    tamanhoTexto: 100,
    altoContraste: false,
    modoLeitura: false,
    destacarLinks: false,
    espacamento: false,
    leituraVoz: false,
    filtroDaltonismo: "nenhum"
};

const tamanhoOriginalRaiz =
    document.documentElement.style.fontSize;

let painelAcessibilidade;
let botaoLeituraVoz;
let leituraAtual = null;

// ==========================================
// FILTROS SVG PARA DALTONISMO
// ==========================================

const svgFiltros = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
);

svgFiltros.setAttribute("aria-hidden", "true");
svgFiltros.style.position = "absolute";
svgFiltros.style.width = "0";
svgFiltros.style.height = "0";
svgFiltros.style.overflow = "hidden";

svgFiltros.innerHTML = `
    <defs>

        <filter id="filtro-protanopia">
            <feColorMatrix type="matrix" values="
                0.152286 1.052583 -0.204868 0 0
                0.114503 0.786281 0.099216 0 0
                -0.003882 -0.048116 1.051998 0 0
                0 0 0 1 0
            "/>
        </filter>

        <filter id="filtro-deuteranopia">
            <feColorMatrix type="matrix" values="
                0.367322 0.860646 -0.227968 0 0
                0.280085 0.672501 0.047413 0 0
                -0.011820 0.042940 0.968881 0 0
                0 0 0 1 0
            "/>
        </filter>

        <filter id="filtro-tritanopia">
            <feColorMatrix type="matrix" values="
                1.255528 -0.076749 -0.178779 0 0
                -0.078411 0.930809 0.147602 0 0
                0.004733 0.691367 0.303900 0 0
                0 0 0 1 0
            "/>
        </filter>

    </defs>
`;

document.documentElement.appendChild(svgFiltros);

// ==========================================
// ESTILOS DE ACESSIBILIDADE
// ==========================================

const estiloAntigo = document.getElementById(
    "estilo-acessibilidade-web"
);

if (estiloAntigo) {
    estiloAntigo.remove();
}

const estilo = document.createElement("style");

estilo.id = "estilo-acessibilidade-web";

estilo.textContent = `

    html.acessibilidade-contraste,
    html.acessibilidade-contraste body {
        background: #000 !important;
        color: #fff !important;
    }

    html.acessibilidade-contraste body * {
        background-color: #000 !important;
        color: #fff !important;
        border-color: #fff !important;
    }

    html.acessibilidade-contraste a {
        color: #ffff00 !important;
        text-decoration: underline !important;
    }

    html.acessibilidade-leitura body {
        background-color: #fffbea !important;
        color: #222 !important;
        line-height: 1.8 !important;
    }

    html.acessibilidade-links a {
        background: #fff2a8 !important;
        color: #003399 !important;
        outline: 2px solid #e69b00 !important;
        text-decoration: underline !important;
    }

    html.acessibilidade-espacamento body {
        letter-spacing: 2px !important;
        line-height: 2 !important;
    }

    /* FILTROS PARA DALTONISMO */

    html.acessibilidade-protanopia body > :not(#acessibilidade-web-host) {
        filter: url(#filtro-protanopia) !important;
    }

    html.acessibilidade-deuteranopia body > :not(#acessibilidade-web-host) {
        filter: url(#filtro-deuteranopia) !important;
    }

    html.acessibilidade-tritanopia body > :not(#acessibilidade-web-host) {
        filter: url(#filtro-tritanopia) !important;
    }

`;

document.documentElement.appendChild(estilo);

// ==========================================
// TAMANHO DO TEXTO
// ==========================================

function alterarTamanhoTexto(acao) {

    if (acao === "aumentar") {
        configuracoes.tamanhoTexto += 10;
    }

    if (acao === "diminuir") {
        configuracoes.tamanhoTexto -= 10;
    }

    configuracoes.tamanhoTexto = Math.max(
        70,
        Math.min(200, configuracoes.tamanhoTexto)
    );

    document.documentElement.style.fontSize =
        configuracoes.tamanhoTexto + "%";

}

// ==========================================
// ALTO CONTRASTE
// ==========================================

function alternarContraste() {

    configuracoes.altoContraste =
        !configuracoes.altoContraste;

    document.documentElement.classList.toggle(
        "acessibilidade-contraste",
        configuracoes.altoContraste
    );

}

// ==========================================
// MODO DE LEITURA
// ==========================================

function alternarLeitura() {

    configuracoes.modoLeitura =
        !configuracoes.modoLeitura;

    document.documentElement.classList.toggle(
        "acessibilidade-leitura",
        configuracoes.modoLeitura
    );

}

// ==========================================
// DESTACAR LINKS
// ==========================================

function alternarLinks() {

    configuracoes.destacarLinks =
        !configuracoes.destacarLinks;

    document.documentElement.classList.toggle(
        "acessibilidade-links",
        configuracoes.destacarLinks
    );

}

// ==========================================
// ESPAÇAMENTO
// ==========================================

function alternarEspacamento() {

    configuracoes.espacamento =
        !configuracoes.espacamento;

    document.documentElement.classList.toggle(
        "acessibilidade-espacamento",
        configuracoes.espacamento
    );

}

// ==========================================
// APLICAR FILTRO DE DALTONISMO
// ==========================================

function aplicarFiltroDaltonismo(filtro) {

    const filtrosPermitidos = [
        "protanopia",
        "deuteranopia",
        "tritanopia",
        "nenhum"
    ];

    if (!filtrosPermitidos.includes(filtro)) {
        return;
    }

    configuracoes.filtroDaltonismo = filtro;

    document.documentElement.classList.remove(
        "acessibilidade-protanopia",
        "acessibilidade-deuteranopia",
        "acessibilidade-tritanopia"
    );

    if (filtro !== "nenhum") {

        document.documentElement.classList.add(
            "acessibilidade-" + filtro
        );

    }

}

// ==========================================
// LEITURA EM VOZ ALTA
// ==========================================

function controlarLeituraVoz() {

    if (!("speechSynthesis" in window)) {
        return;
    }

    if (configuracoes.leituraVoz) {

        speechSynthesis.cancel();

        configuracoes.leituraVoz = false;
        leituraAtual = null;

        atualizarPainel();

        return;
    }

    const texto = document.body.innerText.trim();

    if (!texto) {
        return;
    }

    const leitura = new SpeechSynthesisUtterance(texto);

    leitura.lang = "pt-BR";
    leitura.rate = 1;
    leitura.pitch = 1;

    leituraAtual = leitura;
    configuracoes.leituraVoz = true;

    leitura.onend = function() {

        configuracoes.leituraVoz = false;
        leituraAtual = null;

        atualizarPainel();

    };

    leitura.onerror = function() {

        configuracoes.leituraVoz = false;
        leituraAtual = null;

        atualizarPainel();

    };

    speechSynthesis.speak(leitura);

    atualizarPainel();

}

// ==========================================
// RESTAURAR CONFIGURAÇÕES
// ==========================================

function restaurarConfiguracoes() {

    configuracoes = {
        tamanhoTexto: 100,
        altoContraste: false,
        modoLeitura: false,
        destacarLinks: false,
        espacamento: false,
        leituraVoz: false,
        filtroDaltonismo: "nenhum"
    };

    document.documentElement.style.fontSize =
        tamanhoOriginalRaiz;

    document.documentElement.classList.remove(
        "acessibilidade-contraste",
        "acessibilidade-leitura",
        "acessibilidade-links",
        "acessibilidade-espacamento",
        "acessibilidade-protanopia",
        "acessibilidade-deuteranopia",
        "acessibilidade-tritanopia"
    );

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

    leituraAtual = null;

    chrome.runtime.sendMessage({
        tipo: "RESTAURAR_ZOOM"
    });

    atualizarPainel();

}

// ==========================================
// RECEBER COMANDOS
// ==========================================

chrome.runtime.onMessage.addListener(
    (mensagem, remetente, responder) => {

        if (mensagem.acao === "consultarConfiguracoes") {

            responder({
                sucesso: true,
                configuracoes: { ...configuracoes }
            });

            return true;
        }

        switch (mensagem.acao) {

            case "aumentarTexto":
                alterarTamanhoTexto("aumentar");
                break;

            case "diminuirTexto":
                alterarTamanhoTexto("diminuir");
                break;

            case "altoContraste":
                alternarContraste();
                break;

            case "modoLeitura":
                alternarLeitura();
                break;

            case "destacarLinks":
                alternarLinks();
                break;

            case "espacamento":
                alternarEspacamento();
                break;

            case "leituraVoz":
                controlarLeituraVoz();
                break;

            case "protanopia":
                aplicarFiltroDaltonismo("protanopia");
                break;

            case "deuteranopia":
                aplicarFiltroDaltonismo("deuteranopia");
                break;

            case "tritanopia":
                aplicarFiltroDaltonismo("tritanopia");
                break;

            case "desativarFiltroDaltonismo":
                aplicarFiltroDaltonismo("nenhum");
                break;

            case "restaurar":
                restaurarConfiguracoes();
                break;

            default:

                responder({
                    sucesso: false,
                    mensagem: "Comando não reconhecido."
                });

                return true;

        }

        atualizarPainel();

        responder({
            sucesso: true,
            configuracoes: { ...configuracoes }
        });

        return true;

    }
);

// ==========================================
// CRIAR PAINEL FLUTUANTE
// ==========================================

function criarBotaoAcessibilidade() {

    if (document.getElementById("acessibilidade-web-host")) {
        return;
    }

    const host = document.createElement("div");

    host.id = "acessibilidade-web-host";

    host.style.position = "fixed";
    host.style.bottom = "20px";
    host.style.right = "20px";
    host.style.zIndex = "2147483647";

    document.body.appendChild(host);

    const sombra = host.attachShadow({
        mode: "open"
    });

    const css = document.createElement("style");

    css.textContent = `

        * {
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        .botao-flutuante {
            width: 55px;
            height: 55px;
            border-radius: 50%;
            border: none;
            background: #245A91;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 3px 10px rgba(0,0,0,0.3);
            transition: background 0.2s, transform 0.2s;
        }

        .botao-flutuante:hover {
            background: #194572;
            transform: scale(1.05);
        }

        .botao-flutuante img {
            width: 28px;
            height: 28px;
            filter: brightness(0) invert(1);
        }

        .painel {
            position: absolute;
            bottom: 68px;
            right: 0;
            width: 290px;
            max-height: 75vh;
            overflow-y: auto;
            background: #ffffff;
            color: #222222;
            border: 1px solid #d5dce5;
            border-radius: 12px;
            box-shadow: 0 4px 18px rgba(0,0,0,0.25);
            padding: 16px;
        }

        .painel[hidden] {
            display: none;
        }

        .cabecalho {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
        }

        .cabecalho h2 {
            font-size: 18px;
            color: #245A91;
            margin: 0;
        }

        .fechar {
            background: transparent;
            border: none;
            color: #444;
            font-size: 24px;
            cursor: pointer;
            padding: 2px 6px;
        }

        .grupo {
            border-top: 1px solid #e2e6eb;
            padding-top: 12px;
            margin-top: 12px;
        }

        .grupo h3 {
            font-size: 14px;
            color: #245A91;
            margin: 0 0 9px;
        }

        .acao {
            width: 100%;
            padding: 10px;
            margin: 4px 0;
            border: 1px solid #cbd3dc;
            border-radius: 6px;
            background: #f1f4f8;
            color: #222;
            cursor: pointer;
            font-size: 13px;
            text-align: left;
            transition: background 0.2s, border-color 0.2s;
        }

        .acao:hover {
            background: #dce6f0;
            border-color: #245A91;
        }

        .acao[aria-pressed="true"] {
            background: #dceafa;
            border-color: #245A91;
            color: #163f68;
            font-weight: bold;
        }

        .restaurar {
            background: #245A91;
            color: #ffffff;
            border: none;
            text-align: center;
            font-weight: bold;
            margin-top: 14px;
        }

        .restaurar:hover {
            background: #194572;
        }

        button:focus-visible {
            outline: 3px solid #e69b00;
            outline-offset: 2px;
        }

    `;

    sombra.appendChild(css);

    // ======================================
    // HTML DO PAINEL
    // ======================================

    const conteudo = document.createElement("div");

    conteudo.innerHTML = `

        <section class="painel" id="painel" hidden
            aria-label="Opções de acessibilidade">

            <div class="cabecalho">
                <h2>Acessibilidade</h2>

                <button class="fechar" id="fechar"
                    aria-label="Fechar painel">×</button>
            </div>

            <div class="grupo">
                <h3>Tamanho do texto</h3>

                <button class="acao" data-acao="aumentar">
                    Aumentar texto (+)
                </button>

                <button class="acao" data-acao="diminuir">
                    Diminuir texto (-)
                </button>
            </div>

            <div class="grupo">
                <h3>Visualização</h3>

                <button class="acao" data-acao="contraste"
                    aria-pressed="false">
                    Alto contraste
                </button>

                <button class="acao" data-acao="leitura"
                    aria-pressed="false">
                    Modo de leitura
                </button>

                <button class="acao" data-acao="links"
                    aria-pressed="false">
                    Destacar links
                </button>
            </div>

            <div class="grupo">
                <h3>Leitura e espaçamento</h3>

                <button class="acao" data-acao="voz"
                    aria-pressed="false">
                    Leitura em voz alta
                </button>

                <button class="acao" data-acao="espacamento"
                    aria-pressed="false">
                    Aumentar espaçamento
                </button>
            </div>

            <div class="grupo">
                <h3>Filtros para daltonismo</h3>

                <button class="acao" data-acao="protanopia"
                    aria-pressed="false">
                    Protanopia
                </button>

                <button class="acao" data-acao="deuteranopia"
                    aria-pressed="false">
                    Deuteranopia
                </button>

                <button class="acao" data-acao="tritanopia"
                    aria-pressed="false">
                    Tritanopia
                </button>

                <button class="acao" data-acao="desativarFiltroDaltonismo">
                    Desativar filtro
                </button>
            </div>

            <button class="acao restaurar"
                data-acao="restaurar">
                Restaurar configurações
            </button>

        </section>

        <button class="botao-flutuante" id="abrir"
            aria-label="Abrir opções de acessibilidade"
            aria-expanded="false">

            <img src="${chrome.runtime.getURL("icons/icon48.png")}"
                alt="">

        </button>

    `;

    sombra.appendChild(conteudo);

    painelAcessibilidade =
        sombra.getElementById("painel");

    const botaoAbrir = sombra.getElementById("abrir");
    const botaoFechar = sombra.getElementById("fechar");

    botaoLeituraVoz =
        sombra.querySelector('[data-acao="voz"]');

    // ======================================
    // ABRIR PAINEL
    // ======================================

    botaoAbrir.addEventListener("click", function() {

        painelAcessibilidade.hidden =
            !painelAcessibilidade.hidden;

        botaoAbrir.setAttribute(
            "aria-expanded",
            String(!painelAcessibilidade.hidden)
        );

        if (!painelAcessibilidade.hidden) {
            painelAcessibilidade.querySelector("button").focus();
        }

    });

    // ======================================
    // FECHAR PAINEL
    // ======================================

    botaoFechar.addEventListener("click", function() {

        painelAcessibilidade.hidden = true;

        botaoAbrir.setAttribute(
            "aria-expanded",
            "false"
        );

        botaoAbrir.focus();

    });

    // ======================================
    // EXECUTAR FUNCIONALIDADES
    // ======================================

    painelAcessibilidade.addEventListener(
        "click",
        function(evento) {

            const botao = evento.target.closest(
                "button[data-acao]"
            );

            if (!botao) {
                return;
            }

            switch (botao.dataset.acao) {

                case "aumentar":
                    alterarTamanhoTexto("aumentar");
                    break;

                case "diminuir":
                    alterarTamanhoTexto("diminuir");
                    break;

                case "contraste":
                    alternarContraste();
                    break;

                case "leitura":
                    alternarLeitura();
                    break;

                case "links":
                    alternarLinks();
                    break;

                case "voz":
                    controlarLeituraVoz();
                    break;

                case "espacamento":
                    alternarEspacamento();
                    break;

                case "protanopia":
                    aplicarFiltroDaltonismo("protanopia");
                    break;

                case "deuteranopia":
                    aplicarFiltroDaltonismo("deuteranopia");
                    break;

                case "tritanopia":
                    aplicarFiltroDaltonismo("tritanopia");
                    break;

                case "desativarFiltroDaltonismo":
                    aplicarFiltroDaltonismo("nenhum");
                    break;

                case "restaurar":
                    restaurarConfiguracoes();
                    break;

            }

            atualizarPainel();

        }
    );

    atualizarPainel();

}

// ==========================================
// ATUALIZAR ESTADOS DOS BOTÕES
// ==========================================

function atualizarPainel() {

    if (!painelAcessibilidade) {
        return;
    }

    const estados = {

        contraste: configuracoes.altoContraste,

        leitura: configuracoes.modoLeitura,

        links: configuracoes.destacarLinks,

        voz: configuracoes.leituraVoz,

        espacamento: configuracoes.espacamento,

        protanopia:
            configuracoes.filtroDaltonismo === "protanopia",

        deuteranopia:
            configuracoes.filtroDaltonismo === "deuteranopia",

        tritanopia:
            configuracoes.filtroDaltonismo === "tritanopia"

    };

    for (const acao in estados) {

        const botao = painelAcessibilidade.querySelector(
            '[data-acao="' + acao + '"]'
        );

        if (botao) {

            botao.setAttribute(
                "aria-pressed",
                String(estados[acao])
            );

        }

    }

    if (botaoLeituraVoz) {

        botaoLeituraVoz.textContent =
            configuracoes.leituraVoz
                ? "Parar leitura"
                : "Leitura em voz alta";

    }

}

// ==========================================
// INICIAR EXTENSÃO
// ==========================================

if (document.body) {

    criarBotaoAcessibilidade();

} else {

    document.addEventListener(
        "DOMContentLoaded",
        criarBotaoAcessibilidade,
        { once: true }
    );

}
