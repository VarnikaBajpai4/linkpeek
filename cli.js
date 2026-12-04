#!/usr/bin/env node
"use strict";

const { peek } = require("./index.js");

async function readInput() {
  const args = process.argv.slice(2);
  if (args.length > 0) return args.join(" ");
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

readInput()
  .then(peek)
  .then((results) => {
    if (results.length === 0) {
      console.log("No links found.");
      return;
    }
    for (const { link, title, error } of results) {
      console.log(`${link}  ${error ? `(could not read: ${error})` : title || "(no title)"}`);
    }
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
