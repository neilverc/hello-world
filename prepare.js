const { readFileSync, writeFileSync } = require('node:fs');
writeFileSync('.prepared', readFileSync('hello.txt', 'utf8').toUpperCase());
