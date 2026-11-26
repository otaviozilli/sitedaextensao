
// ==========================================
// RECEBER COMANDOS DA EXTENSÃO
// ==========================================

chrome.runtime.onMessage.addListener(
    function(mensagem, remetente, responder) {

        // RESTAURAR ZOOM
        if (mensagem.tipo === "RESTAURAR_ZOOM") {

            const tabId = remetente.tab
                ? remetente.tab.id
                : null;

            if (tabId) {

                chrome.tabs.setZoom(tabId, 1, function() {

                    responder({
                        sucesso: !chrome.runtime.lastError
                    });

                });

                return true;

            }

            chrome.tabs.query(
                { active: true, currentWindow: true },
                function(tabs) {

                    if (!tabs[0] || !tabs[0].id) {
                        responder({ sucesso: false });
                        return;
                    }

                    chrome.tabs.setZoom(
                        tabs[0].id,
                        1,
                        function() {

                            responder({
                                sucesso: !chrome.runtime.lastError
                            });

                        }
                    );

                }
            );

            return true;
        }

        // ENCAMINHAR COMANDOS PARA A PÁGINA
        if (mensagem.tipo === "EXECUTAR_ACAO") {

            chrome.tabs.query(
                { active: true, currentWindow: true },
                function(tabs) {

                    if (!tabs[0] || !tabs[0].id) {
                        responder({ sucesso: false });
                        return;
                    }

                    chrome.tabs.sendMessage(
                        tabs[0].id,
                        { acao: mensagem.acao },
                        function(resultado) {

                            if (chrome.runtime.lastError) {

                                responder({
                                    sucesso: false
                                });

                                return;
                            }

                            responder({
                                sucesso: true,
                                resultado: resultado
                            });

                        }
                    );

                }
            );

            return true;
        }

    }
);
