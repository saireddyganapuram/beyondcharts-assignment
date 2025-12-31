const chalk = require('chalk');

class Logger {
  static getTimestamp() {
    return new Date().toLocaleTimeString('en-US', { hour12: false });
  }

  static info(message) {
    console.log(chalk.blue(`[${this.getTimestamp()}] ℹ INFO:`), message);
  }

  static success(message) {
    console.log(chalk.green(`[${this.getTimestamp()}] ✓ SUCCESS:`), message);
  }

  static error(message, error = null) {
    console.log(chalk.red(`[${this.getTimestamp()}] ✗ ERROR:`), message);
    if (error) {
      console.log(chalk.red('  Details:'), error.message || error);
    }
  }

  static warn(message) {
    console.log(chalk.yellow(`[${this.getTimestamp()}] ⚠ WARNING:`), message);
  }

  static step(step, total, message) {
    console.log(chalk.cyan(`[${this.getTimestamp()}] [${step}/${total}]`), message);
  }

  static divider() {
    console.log(chalk.gray('─'.repeat(80)));
  }
}

module.exports = Logger;
