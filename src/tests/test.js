const regex = /(?<!')\(([^()']|'\([^()]*\))*\)(?!')/g;

const testCases = [
  { input: "(2 (3 4))", expected: ["(3 4)"] },
  { input: "(3 '(1 2))", expected: ["(3 '(1 2))"] },
  { input: "'(3 4)", expected: [] }, // Quoted - no match
  { input: "'(3 (1 2))", expected: [] }, // NEW TEST: Entire expr quoted → no match
  { input: "(a (b (c d)))", expected: ["(c d)"] },
  { input: "(1 2 (3 4) 5)", expected: ["(3 4)"] },
  { input: "(list '(1 2) (3 4))", expected: ["(3 4)"] },
  { input: "(outer (middle '(inner)))", expected: ["(middle '(inner))"] },
  { input: "(x '(y) z)", expected: ["(x '(y) z)"] },
  { input: "('(a b) (c d))", expected: ["(c d)"] },
  { input: "((a b) (c d))", expected: ["(a b)", "(c d)"] },
];

testCases.forEach(({ input, expected }, i) => {
  const matches = input.match(regex) || [];
  console.log(`Test ${i + 1}: ${input}`);
  console.log(`  Expected: ${expected}`);
  console.log(`  Actual:   ${matches}`);
  console.log(`  Result:   ${JSON.stringify(matches) === JSON.stringify(expected) ? "PASS" : "FAIL"}`);
  console.log("------------------");
});
