const { version } = require("../package.json");
const { greet } = require("./greet");

console.log(`Hello from ci-cd-demo v${version}`);
console.log("Running on Node.js", process.version);
console.log(greet("CI/CD Demo"));
