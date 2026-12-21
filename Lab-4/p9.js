const os =require("os")

const sec = os.uptime();
const hours = (sec / 3600).toFixed(2);
console.log(`Uptime: ${sec} seconds (${hours} hours)`);

