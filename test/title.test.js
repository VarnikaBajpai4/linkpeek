"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { titleOf } = require("../index.js");

test("reads the page title", () => {
  assert.equal(titleOf("<html><head><title>Node.js &amp; npm</title></head></html>"), "Node.js & npm");
});

test("joins a title that spans lines", () => {
  assert.equal(titleOf("<title>\n  A title\n  on two lines\n</title>"), "A title on two lines");
});

test("cuts a long title", () => {
  const long = "x".repeat(200);
  assert.equal(titleOf(`<title>${long}</title>`).length, 80);
});

test("gives null when there is no title", () => {
  assert.equal(titleOf("<html><body>hi</body></html>"), null);
  assert.equal(titleOf("<title>   </title>"), null);
});
