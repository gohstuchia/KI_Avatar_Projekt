document.addEventListener("DOMContentLoaded", () => {
  // Gruppen
  const startGroup = document.getElementById("questions-start");
  const abteilungenGroup = document.getElementById("questions-abteilungen");
  const schulartenGroup = document.getElementById("questions-schularten");
  const infoGroup = document.getElementById("questions-info");

  // Zurück-Buttons
  const backToStart = document.getElementById("back-to-start");
  const backToAbteilungen = document.getElementById("back-to-abteilungen");
  const backToSchularten = document.getElementById("back-to-schularten");

  // Sicherheitscheck
  console.log({
    startGroup,
    abteilungenGroup,
    schulartenGroup,
    infoGroup,
    backToStart,
    backToAbteilungen,
    backToSchularten
  });

  // Alle Frage-Buttons
  const buttons = document.querySelectorAll(".question-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-next");

      if (next === "questions-abteilungen") {
        startGroup.classList.add("hidden");
        abteilungenGroup.classList.remove("hidden");
      }

      if (next === "questions-schularten") {
        abteilungenGroup.classList.add("hidden");
        schulartenGroup.classList.remove("hidden");
      }

      if (next === "questions-info") {
        schulartenGroup.classList.add("hidden");
        infoGroup.classList.remove("hidden");
      }
    });
  });

  // Zurück zu Start
  if (backToStart) {
    backToStart.addEventListener("click", () => {
      abteilungenGroup.classList.add("hidden");
      startGroup.classList.remove("hidden");
    });
  }

  // Zurück zu Abteilungen
  if (backToAbteilungen) {
    backToAbteilungen.addEventListener("click", () => {
      schulartenGroup.classList.add("hidden");
      abteilungenGroup.classList.remove("hidden");
    });
  }

  // Zurück zu Schularten
  if (backToSchularten) {
    backToSchularten.addEventListener("click", () => {
      infoGroup.classList.add("hidden");
      schulartenGroup.classList.remove("hidden");
    });
  }
});