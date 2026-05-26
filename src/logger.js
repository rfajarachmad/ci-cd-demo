/**
 * Lightweight logger with log levels and timestamps.
 */

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };

class Logger {
  constructor(name, level = "info") {
    this.name = name;
    this.level = LEVELS[level] ?? LEVELS.info;
  }

  #format(level, message) {
    const ts = new Date().toISOString();
    return `[${ts}] [${level.toUpperCase()}] [${this.name}] ${message}`;
  }

  debug(msg) { if (this.level <= LEVELS.debug) console.debug(this.#format("debug", msg)); }
  info(msg)  { if (this.level <= LEVELS.info)  console.info(this.#format("info",  msg)); }
  warn(msg)  { if (this.level <= LEVELS.warn)  console.warn(this.#format("warn",  msg)); }
  error(msg) { if (this.level <= LEVELS.error) console.error(this.#format("error", msg)); }
}

function createLogger(name, level) {
  return new Logger(name, level);
}

module.exports = { createLogger };
