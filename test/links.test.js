"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { findLinks, isLink } = require("../index.js");

test("finds every link in a sentence, once each", () => {
  const text = "Docs at https://nodejs.org/en/docs, code on https://github.com/nodejs/node and https://nodejs.org/en/docs again.";
  assert.deepEqual(findLinks(text), ["https://nodejs.org/en/docs", "https://github.com/nodejs/node"]);
});

test("drops the punctuation that ends a sentence", () => {
  assert.deepEqual(findLinks("See http://example.com."), ["http://example.com"]);
  assert.deepEqual(findLinks("(read www.example.org/guide)"), ["www.example.org/guide"]);
});

test("finds nothing in plain text", () => {
  assert.deepEqual(findLinks("no links here, just words"), []);
});

test("knows a whole link from a sentence with a link in it", () => {
  assert.equal(isLink("https://example.com/path?q=1"), true);
  assert.equal(isLink("  http://localhost:3000  "), true);
  assert.equal(isLink("see https://example.com"), false);
  assert.equal(isLink("not a url"), false);
});
