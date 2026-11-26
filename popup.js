
// ==========================================
// ENVIAR COMANDOS PARA A PÁGINA
// ==========================================

function executarAcao(acao) {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function(tabs) {

            if (!tabs[0] || !tabs[0].id) {
                return;
            }

            chrome.tabs.sendMessage(
                tabs[0].id,
                { acao: acao },
                function(resposta) {

                    if (chrome.runtime.lastError) {
                        console.log(
                            "Não foi possível executar nesta página."
                        );
                        return;
                    }

                    atualizarEstados();

                }
            );

        }
    );

}

// ==========================================
// CONSULTAR ESTADOS DAS CONFIGURAÇÕES
// ==========================================

function atualizarEstados() {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function(tabs) {

            if (!tabs[0] || !tabs[0].id) {
                return;
            }

            chrome.tabs.sendMessage(
                tabs[0].id,
                { acao: "consultarConfiguracoes" },
                function(resposta) {

                    if (chrome.runtime.lastError || !resposta) {
                        return;
                    }

                    if (!resposta.configuracoes) {
                        return;
                    }

                    const configuracoes = resposta.configuracoes;

                    // ESTADOS VISUAIS

                    const estados = {
                        altoContraste: configuracoes.altoContraste,
                        modoLeitura: configuracoes.modoLeitura,
                        destacarLinks: configuracoes.destacarLinks,
                        espacamento: configuracoes.espacamento,
                        leituraVoz: configuracoes.leituraVoz
                    };

                    for (const id in estados) {

                        const botao = document.getElementById(id);

                        if (botao) {
                            botao.setAttribute(
                                "aria-pressed",
                                String(Boolean(estados[id]))
                            );
                        }

                    }

                    // FILTROS DE DALTONISMO

                    const filtro =
                        configuracoes.filtroDaltonismo || "nenhum";

                    const filtros = [
                        "protanopia",
                        "deuteranopia",
                        "tritanopia"
                    ];

                    filtros.forEach(function(nome) {

                        const botao =
                            document.getElementById(nome);

                        if (botao) {

                            botao.setAttribute(
                                "aria-pressed",
                                String(filtro === nome)
                            );

                        }

                    });

                    // TEXTO DO BOTÃO DE LEITURA

                    const botaoVoz =
                        document.getElementById("leituraVoz");

                    if (botaoVoz) {

                        botaoVoz.textContent =
                            configuracoes.leituraVoz
                                ? "Parar leitura"
                                : "Leitura em voz alta";

                    }

                }
            );

        }
    );

}

// ==========================================
// TAMANHO DO TEXTO
// ==========================================

document.getElementById("aumentarTexto")
    .addEventListener("click", function() {
        executarAcao("aumentarTexto");
    });

document.getElementById("diminuirTexto")
    .addEventListener("click", function() {
        executarAcao("diminuirTexto");
    });

// ==========================================
// ZOOM DA PÁGINA
// ==========================================

document.getElementById("aumentarZoom")
    .addEventListener("click", function() {
        alterarZoom(0.1);
    });

document.getElementById("diminuirZoom")
    .addEventListener("click", function() {
        alterarZoom(-0.1);
    });

function alterarZoom(valor) {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function(tabs) {

            if (!tabs[0] || !tabs[0].id) {
                return;
            }

            chrome.tabs.getZoom(tabs[0].id, function(zoomAtual) {

                const novoZoom = Math.max(
                    0.5,
                    Math.min(2, zoomAtual + valor)
                );

                chrome.tabs.setZoom(
                    tabs[0].id,
                    novoZoom
                );

            });

        }
    );

}

// ==========================================
// VISUALIZAÇÃO
// ==========================================

document.getElementById("altoContraste")
    .addEventListener("click", function() {
        executarAcao("altoContraste");
    });

document.getElementById("modoLeitura")
    .addEventListener("click", function() {
        executarAcao("modoLeitura");
    });

document.getElementById("destacarLinks")
    .addEventListener("click", function() {
        executarAcao("destacarLinks");
    });

// ==========================================
// LEITURA E ESPAÇAMENTO
// ==========================================

document.getElementById("leituraVoz")
    .addEventListener("click", function() {
        executarAcao("leituraVoz");
    });

document.getElementById("espacamento")
    .addEventListener("click", function() {
        executarAcao("espacamento");
    });

// ==========================================
// FILTROS PARA DALTONISMO
// ==========================================

document.getElementById("protanopia")
    .addEventListener("click", function() {
        executarAcao("protanopia");
    });

document.getElementById("deuteranopia")
    .addEventListener("click", function() {
        executarAcao("deuteranopia");
    });

document.getElementById("tritanopia")
    .addEventListener("click", function() {
        executarAcao("tritanopia");
    });

document.getElementById("desativarFiltroDaltonismo")
    .addEventListener("click", function() {
        executarAcao("desativarFiltroDaltonismo");
    });

// ==========================================
// CONSULTAR ESTADOS AO ABRIR O POPUP
// ==========================================

atualizarEstados();
