const { version } = require("../package.json");
const { greet } = require("./greet");
const { createLogger } = require("./logger");

const log = createLogger("app");

log.info(`Starting ci-cd-demo v${version}`);
log.info(`Node.js ${process.version}`);
log.info(greet("CI/CD Demo"));
