import { global } from "./built-ins"
import { logger } from "./logger"
import { isVar } from "./types"

enum Operators {
  ADD = "+",
  SUBTRACT = "-",
  MULTIPLY = "*",
  DIVIDE = "/",
}

// TODO rename
enum Constants {
  Q_EXPR_BEGIN = "'(",
  Q_EXPR_END = "')",

  STR_BEGIN = `"`,
  STR_END = `"`,

  CHAR_BEGIN = "'",
  CHAR_END = "'",
}

function evalInt(val: string) {
  // TODO add try/catch
  if (isVar(val)) {
    return parseInt(global[val])
  }
  return parseInt(val)
}

// TODO move?
export function tokenize(input: string) {
  const tokens: string[] = [];
  let current = "";
  let i = 0;
  const n = input.length;

  while (i < n) {
    const char = input[i];

    if (/\s/.test(char) && !current.startsWith(Constants.CHAR_BEGIN) && !current.startsWith(Constants.CHAR_END)) {
      if (current) {
        tokens.push(current);
      }
      current = "";
      i++;
      continue;
    }

    if (char === "'" && input[i + 1] === "(") {
      if (current) {
        tokens.push(current);
      }
      current = char;
      i++;
      let depth = 1;
      while (i < n && depth > 0) {
        current += input[i];
        if (input[i] === "(") {
          depth++;
        }
        if (input[i] === ")") {
          depth--;
        }
        i++;
      }
      tokens.push(current);
      current = "";
      continue;
    }

    if (char === Constants.STR_BEGIN) {
      if (current) tokens.push(current);
      current = char;
      i++;
      while (i < n && input[i] !== Constants.STR_END) {
        current += input[i];
        i++;
      }
      if (i < n) current += input[i++];
      tokens.push(current);
      current = "";
      continue;
    }

    if (char === Constants.CHAR_BEGIN && (i + 2 >= n || input[i + 2] === Constants.CHAR_END || /\s/.test(input[i + 2]))) {
      if (current) tokens.push(current);
      current = char;
      i++;
      if (i < n) current += input[i++];
      if (i < n && input[i] === "'") current += input[i++];
      tokens.push(current);
      current = "";
      continue;
    }

    current += char;
    i++;
  }

  if (current) tokens.push(current);
  return tokens;
}

function evaluateExpr(expr: string) {
  // tokenize works. what doesn't work is nested expressions
  const exprParts = tokenize(expr.slice(1, expr.length - 1))

  console.log(exprParts)
  logger.debug("PARTS: " + exprParts)
  const operator = exprParts[0]
  const operands = exprParts.slice(1)

  switch (operator) {
    case Operators.ADD: {
      return operands.reduce((acc, operand) => acc + evalInt(operand), 0)
    }
    case Operators.SUBTRACT: {
      return operands.slice(1).reduce((acc, operand) => acc - evalInt(operand), evalInt(operands[0]))
    }
    case Operators.MULTIPLY: {
      return operands.reduce((acc, operand) => acc * evalInt(operand), 1)
    }
    case Operators.DIVIDE: {
      return operands.reduce((acc, operand) => acc / evalInt(operand), 1)
    }
    default: {
      const func = global[operator]
      if (!func) {
        throw new Error(`ERROR: Undefined variable '${operator}'`)
      }
      return func(operands)
    }
  }
}

export function evaluate(arg: string) {
  /*
   * get inner most s-expressions. no regard for quoted s-expressions
   */
  // const sExprRegex = /\([^()]*\)/gm
  
  // const sExprRegex = /(?<!')\([^()]*\)/gm
  // const sExprRegex = /'\([^()]*\)|\([^()]*\)/gm
  
  /*
   * inner most s-expression excluding quoted expressions.
   * does not work for s expressions nested inside quoted expressions
   */
  const sExprRegex = /(?<!')\(([^()']|'\([^()]*\))*\)(?!')/g;

  /*
   * get outermost quoted s-expression
   */
  const qExprRegex = /\'\(.*\)/gm 
  const qExpr = arg.match(qExprRegex)

  const sExpr = arg.match(sExprRegex)
  logger.debug("SEXPR: " + JSON.stringify(sExpr))
  if (sExpr) {
    const expr = sExpr[0].trim()
    logger.debug("EXPR: " + expr)
    const result = evaluateExpr(expr)
    logger.debug("RESULT: " + result)
    const newExpr = arg.replace(expr, result.toString())
    logger.debug("NEW EXPR: " + newExpr)
    return evaluate(newExpr);
  }

  if (isVar(arg)) {
    logger.debug(`${arg} is a VAR`)
    return global[arg];
  }

  return arg;
}
