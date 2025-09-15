document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggleBlock");
  const status = document.getElementById("status");

  // Carrega estado salvo
  chrome.storage.sync.get(["enabled"], (res) => {
    const isEnabled = res.enabled ?? false;
    toggle.checked = isEnabled;
    status.innerHTML = "Bloqueio: <strong>" + (isEnabled ? "Ativado" : "Desativado") + "</strong>";
  });

  // Atualiza ao clicar
  toggle.addEventListener("change", () => {
    const isEnabled = toggle.checked;
    chrome.storage.sync.set({ enabled: isEnabled });
    status.innerHTML = "Bloqueio: <strong>" + (isEnabled ? "Ativado" : "Desativado") + "</strong>";
  });
});
