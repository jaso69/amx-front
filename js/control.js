(function () {
    "use strict";

    const CONFIG_KEY = "amx_config";

    const els = {
        offBtn: document.getElementById("offBtn"),
        tabs: Array.from(document.querySelectorAll(".tab")),
        panels: Array.from(document.querySelectorAll(".tab-panel")),
        matrixBtn: document.getElementById("matrixBtn"),
        configBtn: document.getElementById("configBtn"),
        configPanel: document.getElementById("configPanel"),
        configClose: document.getElementById("configClose"),
        amxHost: document.getElementById("amxHost"),
        amxPort: document.getElementById("amxPort"),
        saveConfig: document.getElementById("saveConfig"),
    };

    function loadConfig() {
        try {
            const raw = localStorage.getItem(CONFIG_KEY);
            if (raw) return JSON.parse(raw);
        } catch (e) {
            console.warn("Config inválida, usando defaults", e);
        }
        return { host: "", port: 80 };
    }

    function saveConfig(cfg) {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    }

    function applyConfigToForm() {
        const cfg = loadConfig();
        els.amxHost.value = cfg.host;
        els.amxPort.value = cfg.port;
    }

    function switchTab(tabName) {
        els.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
        els.panels.forEach((p) => {
            const active = p.dataset.panel === tabName;
            p.classList.toggle("active", active);
            p.hidden = !active;
        });
    }

    function powerOff() {
        window.location.href = "index.html";
    }

    function openConfigPanel() {
        applyConfigToForm();
        els.configPanel.hidden = false;
    }

    function closeConfigPanel() {
        els.configPanel.hidden = true;
    }

    function toggleConfigPanel() {
        if (els.configPanel.hidden) openConfigPanel();
        else closeConfigPanel();
    }

    function handleSaveConfig() {
        saveConfig({
            host: els.amxHost.value.trim(),
            port: parseInt(els.amxPort.value, 10) || 80,
        });
        closeConfigPanel();
    }

    // Eventos
    els.offBtn.addEventListener("click", powerOff);
    els.tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
    els.configBtn.addEventListener("click", toggleConfigPanel);
    els.configClose.addEventListener("click", closeConfigPanel);
    els.saveConfig.addEventListener("click", handleSaveConfig);
    if (els.matrixBtn) {
        els.matrixBtn.addEventListener("click", () => {
            window.location.href = "matriz.html";
        });
    }

    document.addEventListener("click", (e) => {
        if (els.configPanel.hidden) return;
        if (els.configPanel.contains(e.target) || els.configBtn.contains(e.target)) return;
        closeConfigPanel();
    });

    applyConfigToForm();
})();
