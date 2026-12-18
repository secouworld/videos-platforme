"use strict";

(function exposeWebVttValidator(root) {
  function parseTimestamp(value) {
    const parts = value.split(":");
    const secondsPart = parts.pop();
    const minutePart = parts.pop();
    const hourPart = parts.pop();
    const [seconds, milliseconds] = secondsPart.split(".");
    const minutes = Number(minutePart);
    const hours = hourPart === undefined ? 0 : Number(hourPart);

    if (
      Number(seconds) > 59 ||
      (hourPart !== undefined && minutes > 59) ||
      !Number.isInteger(minutes) ||
      !Number.isInteger(hours)
    ) return null;

    return ((hours * 60 + minutes) * 60 + Number(seconds)) * 1000 + Number(milliseconds);
  }

  function validateWebVtt(input) {
    const lines = String(input).replace(/\r\n?/g, "\n").replace(/^\uFEFF/, "").split("\n");
    const errors = [];
    const warnings = [];
    const cues = [];
    if (!/^WEBVTT(?:[ \t].*)?$/.test(lines[0] || "")) {
      errors.push({ line: 1, message: "L’en-tête WEBVTT manque ou est mal formé." });
    }

    let index = 1;
    while (index < lines.length) {
      while (index < lines.length && !lines[index].trim()) index++;
      if (index >= lines.length) break;

      const blockStart = index;
      const marker = lines[index].trim();
      if (/^(NOTE|STYLE|REGION)(?:\s|$)/.test(marker)) {
        while (index < lines.length && lines[index].trim()) index++;
        continue;
      }

      let timingLine = lines[index];
      let timingIndex = index;
      if (!timingLine.includes("-->") && index + 1 < lines.length) {
        timingLine = lines[index + 1];
        timingIndex = index + 1;
      }
      const timing = /^((?:\d{2,}:)?\d{2,}:\d{2}\.\d{3})\s+-->\s+((?:\d{2,}:)?\d{2,}:\d{2}\.\d{3})(?:\s+.*)?$/.exec(timingLine);
      if (!timing) {
        errors.push({ line: blockStart + 1, message: "Bloc ignoré : ligne de minutage WebVTT introuvable ou mal formée." });
        while (index < lines.length && lines[index].trim()) index++;
        continue;
      }

      const start = parseTimestamp(timing[1]);
      const end = parseTimestamp(timing[2]);
      if (start === null || end === null) {
        errors.push({ line: timingIndex + 1, message: "Horodatage invalide : minutes/secondes hors format." });
      } else if (end <= start) {
        errors.push({ line: timingIndex + 1, message: "La fin du cue doit être postérieure à son début." });
      }

      const textLines = [];
      index = timingIndex + 1;
      while (index < lines.length && lines[index].trim()) {
        textLines.push(lines[index]);
        index++;
      }
      const cue = { line: timingIndex + 1, start, end, text: textLines.join("\n") };
      cues.push(cue);
      if (textLines.every((line) => !line.trim())) {
        warnings.push({ line: timingIndex + 1, message: "Cue sans texte." });
      }
      const previous = cues.at(-2);
      if (previous && previous.end !== null && start !== null && previous.end > start) {
        warnings.push({ line: timingIndex + 1, message: "Chevauchement possible avec le cue précédent; vérifiez-le dans le contexte." });
      }
    }

    return { cues, errors, warnings };
  }

  const api = Object.freeze({ validateWebVtt });
  root.WebVttValidator = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
