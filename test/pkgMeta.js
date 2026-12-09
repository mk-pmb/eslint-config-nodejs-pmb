'use strict';
/*
  This module is needed to evade a bug in rule
  `n/no-unsupported-features/node-builtins` that makes it fail with
  "TypeError: tracker.iteratePropertyReferences is not a function or its
  return value is not iterable" if we use `import.meta` anywhere in `*.mjs`.
*/

const manifFile = require.resolve('../package.json');
const manifData = require('../package.json');

const pkgMeta = JSON.parse(JSON.stringify(manifData));
pkgMeta['/'] = manifFile.split(/(?=\/)/).slice(0, -1).join('');

module.exports = pkgMeta;
