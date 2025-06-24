import readline from "node:readline"
import { evaluate } from "./lang"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '=> '
});

console.log("ENTERING REPL")
rl.prompt();

rl.on('line', (line) => {
  switch (line.trim()) {
    case 'exit':
      console.log('Exiting the shell...');
      rl.close();
      break;
    case 'hello':
      console.log('Hello, world!');
      break;
    default:
      try {
        const evaled = evaluate(line);
        console.log(evaled);
      } catch (error) {
        console.log(error.message)
      }
      break;
  }
  rl.prompt();
}).on('close', () => {
  console.log('EXITING');
  process.exit(0);
});

