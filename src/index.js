const { version } = require("../package.json");

console.log(`Hello from ci-cd-demo v${version}`);
console.log("Running on Node.js", process.version);
