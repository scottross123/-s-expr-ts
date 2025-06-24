enum DebugLevels {
  NONE = 0,
  DEBUG = 1,
  WARN = 2,
  INFO = 3
}

export class Logger {
  level: DebugLevels

  constructor(level: DebugLevels) {
    this.level = level
  }

  private printMsg(key: string, message: unknown) {
    const finalMessage = message
    console.debug(`[${key.toUpperCase()}]: ${finalMessage}`)
  }

  debug(message: unknown) {
    if (this.level > 0) {
      this.printMsg("debug", message)
    }
  }

  log(message: unknown) {
    this.printMsg("log", message)
  }
}

export const logger = new Logger(DebugLevels.DEBUG);
