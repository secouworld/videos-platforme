"use strict";

const example = `WEBVTT

00:00:00.000 --> 00:00:02.500
Bonjour et bienvenue.

00:00:02.500 --> 00:00:05.000
Ceci est un exemple fictif.
`;
const source = document.querySelector("#vtt-source");
const validateButton = document.querySelector("#validate");
const loadExampleButton = document.querySelector("#load-example");
const results = document.querySelector("#results");
const cueCount = document.querySelector("#cue-count");
const summary = document.querySelector("#summary");
const issues = document.querySelector("#issues");

source.value = example;

function renderReport(report) {
  results.hidden = false;
  cueCount.textContent = `${report.cues.length} cue${report.cues.length === 1 ? "" : "s"}`;
  const totalIssues = report.errors.length + report.warnings.length;
  summary.textContent = totalIssues === 0
    ? "Aucun problème détecté par ces contrôles de base. Relisez et testez le fichier final."
    : `${report.errors.length} erreur${report.errors.length === 1 ? "" : "s"} et ${report.warnings.length} avertissement${report.warnings.length === 1 ? "" : "s"} détecté${totalIssues === 1 ? "" : "s"}.`;

  const entries = [
    ...report.errors.map((issue) => ({ ...issue, kind: "error", label: "Erreur" })),
    ...report.warnings.map((issue) => ({ ...issue, kind: "warning", label: "À vérifier" })),
  ];
  if (entries.length === 0) {
    const item = document.createElement("li");
    item.className = "issue-ok";
    item.textContent = "Structure de base correcte selon le contrôle partiel.";
    issues.replaceChildren(item);
    return;
  }

  issues.replaceChildren(...entries.map((issue) => {
    const item = document.createElement("li");
    item.className = issue.kind === "error" ? "issue-error" : "issue-warning";
    item.textContent = `Ligne ${issue.line} — ${issue.label} : ${issue.message}`;
    return item;
  }));
}

validateButton.addEventListener("click", () => {
  renderReport(WebVttValidator.validateWebVtt(source.value));
});

loadExampleButton.addEventListener("click", () => {
  source.value = example;
  source.focus();
  renderReport(WebVttValidator.validateWebVtt(source.value));
});

renderReport(WebVttValidator.validateWebVtt(source.value));
