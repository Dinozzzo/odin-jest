// CAPITALIZE
function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// REVERSE
function reverse(string) {
  return string.split("").reverse().join("");
}

// CALCULATE
const calculate = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};

// CAESAR CIPHER
function caesarCipher(str, shift) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char >= "a" && char <= "z") {
      let code = char.charCodeAt(0);
      let shifted = ((code - 97 + shift) % 26) + 97;
      let newChar = String.fromCharCode(shifted);
      result += newChar;
    } else if (char >= "A" && char <= "Z") {
      let code = char.charCodeAt(0);
      let shifted = ((code - 65 + shift + 26) % 26) + 65;
      result += String.fromCharCode(shifted);
    } else {
      result += char;
    }
  }

  return result;
}

console.log(caesarCipher("Hello, World!"));

// NUMBERS
function analyzeArray(array) {
  const average = array.reduce((a, b) => a + b, 0) / array.length;
  const min = Math.min(...array);
  const max = Math.max(...array);
  const length = array.length;

  return { average, min, max, length };
}

// EXPORTS
module.exports = {
  capitalize,
  reverse,
  calculate,
  caesarCipher,
  analyzeArray,
};
