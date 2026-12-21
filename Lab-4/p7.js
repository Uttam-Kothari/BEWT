const os = require("os");

const bytesToGB = (bytes) => (bytes / (1024 ** 3)).toFixed(2);

console.log(`Total Memory: ${bytesToGB(os.totalmem())} GB`);
console.log(`Free Memory:  ${bytesToGB(os.freemem())} GB`);