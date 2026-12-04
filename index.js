"use strict";

const _ = require("lodash");
const request = require("request");
const urlRegex = require("url-regex");

const TITLE_LENGTH = 80;

/** Every distinct link in a piece of text, in the order they first appear. */
function findLinks(text) {
  const found = String(text).match(urlRegex()) || [];
  // A link at the end of a sentence keeps its full stop or comma; drop it.
  return _.uniq(found.map((link) => link.replace(/[.,;:!?)]+$/, "")));
}

/** True when the whole string is one link. */
function isLink(value) {
  return urlRegex({ exact: true }).test(String(value).trim());
}

/** The page title in an HTML document, cut to a readable length, or null. */
function titleOf(html) {
  const match = /<title[^>]*>([^<]*)<\/title>/i.exec(String(html));
  if (!match) return null;
  const title = _.unescape(match[1]).replace(/\s+/g, " ").trim();
  return title ? _.truncate(title, { length: TITLE_LENGTH }) : null;
}

/** Fetches one page and resolves to its title, or null when it has none. */
function fetchTitle(link) {
  const url = /^[a-z]+:\/\//i.test(link) ? link : `https://${link}`;
  return new Promise((resolve, reject) => {
    request({ url, timeout: 10000, headers: { "User-Agent": "linkpeek" } }, (error, response, body) => {
      if (error) return reject(error);
      if (response.statusCode >= 400) return reject(new Error(`${url} answered ${response.statusCode}`));
      resolve(titleOf(body));
    });
  });
}

/** Finds the links in a text and fetches each title: [{ link, title, error }]. */
async function peek(text) {
  return Promise.all(
    findLinks(text).map(async (link) => {
      try {
        return { link, title: await fetchTitle(link) };
      } catch (error) {
        return { link, title: null, error: error.message };
      }
    }),
  );
}

module.exports = { findLinks, isLink, titleOf, fetchTitle, peek };
