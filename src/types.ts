enum Types {
  Integer,
  Char,
  String,
  T,
  Nil,
}

export function isString(maybeStr: string) {
  // this doesn't work exactly just yet
  const strRegex = /\"[^"]*\"/gm
  return !!maybeStr.match(strRegex)
}

export function isInteger(maybeInt: string) {
  try {
    const int = parseInt(maybeInt)
    return !!int || int === 0;
  } catch (error) {
    return false
  }
}

export function isNil(maybeNil: string) {
  return maybeNil.toLowerCase() === "nil"
}

export function isT(maybeT: string) {
  return maybeT.toLowerCase() === "t"
}

export function isVar(maybeVar: string) {
  return (
    !isString(maybeVar) &&
    !isInteger(maybeVar) &&
    !isNil(maybeVar) &&
    !isT(maybeVar)
  )
}

