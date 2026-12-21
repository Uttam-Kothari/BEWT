const path = require("path");

const fullpath=__filename;

console.log(path.dirname(fullpath));
console.log(path.basename(fullpath));
console.log(path.extname(fullpath));
