function checkPalindrome(str) {
  if (str === 0 || str === 1) return false;

  const reversedStr = str.split("").reverse().join("");

  return str === reversedStr;
}

const words = [
  "world",
  "recar",
  "hello",
  "level",
  "radar",
  "javascript",
  "madam",
  "python",
  "racecar",
  "nodejs",
  "refer",
  "programming",
  "civic",
  "algorithm",
  "deified",
  "function",
  "rotor",
];

words.forEach((word) => {
  if (checkPalindrome(word)) {
    console.log(`${word} is a palindrome`);
  } else {
    console.log(`${word} is not a palindrome`);
  }
});
