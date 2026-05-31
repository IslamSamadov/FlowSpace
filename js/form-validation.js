
(function () {
  const form = document.querySelector(".multistep-form");
  if (!form) return;

  function currentStepNumber() {
    const checked = form.querySelector('input[name="step"]:checked');
    return parseInt(checked?.id.replace("step-", "") || "1", 10);
  }

  function goToStep(stepId) {
    const radio = form.querySelector(`#${stepId}`);
    if (radio) radio.checked = true;
  }

  function validatePanel(panel) {
    if (!panel) return false;

    panel.classList.add("was-validated");
    const fields = panel.querySelectorAll("input, select, textarea");

    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus({ preventScroll: true });
        field.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
      }
    }
    return true;
  }

  function validateStepsUpTo(targetStep) {
    for (let step = 1; step < targetStep; step++) {
      const panel = form.querySelector(`.form-panel[data-step="${step}"]`);
      if (!validatePanel(panel)) {
        goToStep(`step-${step}`);
        return false;
      }
    }
    return true;
  }

  form.addEventListener("click", (event) => {
    const nextBtn = event.target.closest("[data-next]");
    const prevBtn = event.target.closest("[data-prev]");

    if (prevBtn) {
      event.preventDefault();
      goToStep(prevBtn.dataset.prev);
      return;
    }

    if (!nextBtn) return;

    event.preventDefault();
    const panel = nextBtn.closest(".form-panel");
    if (validatePanel(panel)) {
      goToStep(nextBtn.dataset.next);
    }
  });

  form.querySelectorAll(".form-progress label").forEach((label) => {
    label.addEventListener("click", (event) => {
      const targetId = label.getAttribute("for");
      const targetStep = parseInt(targetId.replace("step-", ""), 10);
      const current = currentStepNumber();

      if (targetStep <= current) return;

      event.preventDefault();
      if (validateStepsUpTo(targetStep)) {
        goToStep(targetId);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    for (let step = 1; step <= 3; step++) {
      const panel = form.querySelector(`.form-panel[data-step="${step}"]`);
      if (!validatePanel(panel)) {
        goToStep(`step-${step}`);
        return;
      }
    }

    alert("Workspace created! (Demo — no data is sent.)");
    form.reset();
    goToStep("step-1");
    form.querySelectorAll(".was-validated").forEach((el) => el.classList.remove("was-validated"));
  });
  
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement)) return;

    const panel = field.closest(".form-panel");
    if (panel?.classList.contains("was-validated") && field.checkValidity()) {
      const invalid = panel.querySelector("input:invalid, select:invalid, textarea:invalid");
      if (!invalid) panel.classList.remove("was-validated");
    }
  });
})();
