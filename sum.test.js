const { capitalize, reverse, calculate } = require("./sum.js");

it("string is capitalized", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("string is reversed", () => {
  expect(reverse("hello")).toBe("olleh");
});

test("addition is ok", () => {
  expect(calculate.add(2, 3)).toBe(5);
});

test("subtract is ok", () => {
  expect(calculate.subtract(2, 3)).toBe(-1);
});

test("divide is ok", () => {
  expect(calculate.divide(2, 2)).toBe(1);
});

test("multiply is ok", () => {
  expect(calculate.multiply(2, 2)).toBe(4);
});
