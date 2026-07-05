(function () {
    "use strict";

    const CONFIG_KEY = "amx_config";

    const els = {
        powerBtn: document.getElementById("powerBtn"),
        configBtn: document.getElementById("configBtn"),
        configPanel: document.getElementById("configPanel"),
        configClose: document.getElementById("configClose"),
        amxHost: document.getElementById("amxHost"),
        amxPort: document.getElementById("amxPort"),
        saveConfig: document.getElementById("saveConfig"),
    };

    let state = {
        power: false,
        config: loadConfig(),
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
        state.config = cfg;
        localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    }

    function configFormToObj() {
        return {
            host: els.amxHost.value.trim(),
            port: parseInt(els.amxPort.value, 10) || 80,
        };
    }

    function applyConfigToForm() {
        els.amxHost.value = state.config.host;
        els.amxPort.value = state.config.port;
    }

    function baseUrl() {
        const host = state.config.host;
        if (!host) return "";
        const port = state.config.port || 80;
        return `http://${host}:${port}`;
    }

    async function sendAmxCommand(endpoint) {
        const base = baseUrl();
        if (!base) {
            alert("Configura la IP del controlador AMX en el panel de configuración.");
            openConfigPanel();
            return null;
        }
        const url = `${base}${endpoint}`;
        try {
            const res = await fetch(url, { method: "POST" });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res;
        } catch (err) {
            console.error("Error de comunicación con AMX:", err);
            alert("No se pudo conectar con el controlador AMX. Revisa la configuración.");
            return null;
        }
    }

    function setPower(on) {
        state.power = on;
        els.powerBtn.classList.toggle("on", on);
        els.powerBtn.setAttribute("aria-label", on ? "Apagar sistema" : "Encender sistema");
        const label = els.powerBtn.querySelector(".power-label");
        label.textContent = on ? "Encendido" : "Encender";
    }

    function togglePower() {
        setPower(true);
        window.location.href = "control.html";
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
        saveConfig(configFormToObj());
        closeConfigPanel();
    }

    // Eventos
    els.powerBtn.addEventListener("click", togglePower);
    els.configBtn.addEventListener("click", toggleConfigPanel);
    els.configClose.addEventListener("click", closeConfigPanel);
    els.saveConfig.addEventListener("click", handleSaveConfig);

    // Cerrar panel al clickar fuera
    document.addEventListener("click", (e) => {
        if (els.configPanel.hidden) return;
        if (els.configPanel.contains(e.target) || els.configBtn.contains(e.target)) return;
        closeConfigPanel();
    });

    // Inicialización
    applyConfigToForm();
})();
