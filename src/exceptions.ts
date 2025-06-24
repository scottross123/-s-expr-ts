enum Exceptions {
  Arity = "ArityException"
}

export function throwArityException(
  func: string,
  expectedArgs: number,
  actualArgs: number) {
  throw new Error(`Arity Exception: '${func}' expected ${expectedArgs} but received ${actualArgs}`)
}

export function throwRedefineConstException(
  name: string,
  value: string
) {
  throw new Error(`Redefine Consant Exception: tried to define '${name}' as '${value}`)
}
