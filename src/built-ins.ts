import { throwArityException, throwRedefineConstException } from "./exceptions"
import { evaluate } from "./lang"
import { logger } from "./logger"

type Var = {
  value: string
  type: "var" | "const"
}

type Namespace = {
  name: string,
}

const functions = {
  "defvar": defvar,
  "print-vars": printVars,
}

export const vars = {

}

// TODO I need some concept of namespaces.
export const global = {
  ...functions,
  ...vars,
}

export function defvar(args: string[]) {
  const arity = 2
  if (args.length > arity) {
    throwArityException("defvar", arity, args.length)
  }
  
  const name = args[0]
  const value = args[1]
  global[name] = evaluate(value)
  logger.debug("VARS: " + JSON.stringify(global))
  return name
}

// TODO this is wrong. Instead I should have a separate namespace or property to differnece consts and vars. becuase with this implementation you can still redefine consts with defvar
export function defconst(args: string []) {
  const arity = 2
  if (args.length > arity) {
    throwArityException("defconst", arity, args.length)
  }
  
  const name = args[0]
  const value = args[1]

  if (global[name]) {
    throwRedefineConstException(name, value)
  }
  global[name] = evaluate(value)
  return name
}

// special function for debugging purposes
export function printVars() {
  console.log(global)
  return "nil"
}
