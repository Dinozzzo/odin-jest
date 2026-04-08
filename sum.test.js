const {
  capitalize,
  reverse,
  calculate,
  caesarCipher,
  analyzeArray,
} = require("./sum.js");

// CAPITALIZE
it("string is capitalized", () => {
  expect(capitalize("hello")).toBe("Hello");
});

// REVERSE
test("string is reversed", () => {
  expect(reverse("hello")).toBe("olleh");
});

// CALCULATE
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

// CAESAR CIPHER

test("Caesar Cipher is operating", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("Caesar Cipher 2 is operating as well", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

// NUMBERS
test("Average is analyzed", () => {
  expect(analyzeArray([1, 2, 3]).average).toBe(2);
});

test("Min is analyzed", () => {
  expect(analyzeArray([1, 2, 3]).min).toBe(1);
});

test("Max is analyzed", () => {
  expect(analyzeArray([1, 2, 3]).max).toBe(3);
});

test("Length is analyzed", () => {
  expect(analyzeArray([1, 2, 3]).length).toBe(3);
});

test("Array is analyzed", () => {
  expect(analyzeArray([1, 2, 3])).toEqual({
    average: 2,
    min: 1,
    max: 3,
    length: 3,
  });
});
