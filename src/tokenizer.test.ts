import { tokenize } from "./lang"

// TODO just use jest
function test(
  input: unknown,
  expected: unknown,
  callback: (input: any) => any) {
  const result = callback(input)
  if (JSON.stringify(result) === JSON.stringify(expected)) {
    console.log(`PASS: ${JSON.stringify(result)} == ${JSON.stringify(expected)}`)
  } else {
    console.log(`FAILURE: Recieved ${JSON.stringify(result)} but expected ${JSON.stringify(expected)}`)
    console.log( result )

  }
}

test(`1 2 '(1 2)`, ["1", "2", "'(1 2)"], tokenize)
test(`"abc" 2 '(1 2)`, [`"abc"`, "2", "'(1 2)"], tokenize)
test(`1 'c' '(1 2)`, ["1", "'c'", "'(1 2)"], tokenize)
test(`1 2 '(1 'c')`, ["1", "2", "'(1 'c')"], tokenize)
test(`1 2 '(1 "abc")`, ["1", "2", `'(1 "abc")`], tokenize)
