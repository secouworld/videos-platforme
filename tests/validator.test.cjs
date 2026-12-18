"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { validateWebVtt } = require("../examples/verificateur-vtt/validator.js");

test("accepts a basic WebVTT file with optional cue identifiers and settings", () => {
  const report = validateWebVtt(`WEBVTT - sample

intro
00:00:00.000 --> 00:00:02.000 align:start
Hello.

00:02.000 --> 00:05.000
World.
`);
  assert.equal(report.cues.length, 2);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);
});

test("requires a WEBVTT header and detects malformed timing", () => {
  const report = validateWebVtt(`NOT VTT

00:00:90.000 --> 00:01.000
Text
`);
  assert.match(report.errors[0].message, /en-tête WEBVTT/);
  assert.ok(report.errors.some((issue) => /Horodatage invalide/.test(issue.message)));
});

test("detects non-positive cue duration and possible overlap", () => {
  const report = validateWebVtt(`WEBVTT

00:00:03.000 --> 00:00:03.000
First

00:02.000 --> 00:04.000
Second
`);
  assert.ok(report.errors.some((issue) => /postérieure/.test(issue.message)));
  assert.ok(report.warnings.some((issue) => /Chevauchement possible/.test(issue.message)));
});

test("reports empty cue text and skips NOTE blocks", () => {
  const report = validateWebVtt(`WEBVTT

NOTE this comment is ignored
not a cue

00:00:00.000 --> 00:00:01.000

`);
  assert.equal(report.cues.length, 1);
  assert.equal(report.errors.length, 0);
  assert.ok(report.warnings.some((issue) => /sans texte/.test(issue.message)));
});
