const liveRegion = document.querySelector("[data-live]");

document.querySelectorAll("[data-toggle-target]").forEach((button) => {
  const target = document.querySelector(button.dataset.toggleTarget);
  if (!target) return;

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? "자세히" : "접기";
    target.hidden = expanded;
    if (liveRegion) {
      liveRegion.textContent = expanded ? "세부 정보를 접었습니다." : "세부 정보를 펼쳤습니다.";
    }
  });
});

document.querySelectorAll("[data-panel-group]").forEach((group) => {
  const controls = group.querySelectorAll("[data-panel-target]");
  const panels = group.querySelectorAll("[data-panel]");

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const targetName = control.dataset.panelTarget;
      controls.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === control));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== targetName;
      });
      if (liveRegion) {
        liveRegion.textContent = `${control.textContent.trim()} 내용을 표시합니다.`;
      }
    });
  });
});
