function multiply(a, b, c) {
  if (a === b || b === c || a === c) {
    throw new Error("Numbers must not be the same!");
  }
  return a * b * c;
}

const convertToSeconds = function(minutes) {
  return minutes * 60;
};

function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

function countVowels(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return [...str].filter(char => vowels.includes(char)).length;
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

const testNumbers = [2, 4, 17, 20];
const primeResults = testNumbers.map(n => ({
  number: n,
  isPrime: isPrime(n)
}));

console.log(multiply(2, 3 ,4));
console.log(convertToSeconds(5));
console.log(fahrenheitToCelsius(100));
console.log(reverseString("tpircavaJ"));
console.log(countVowels("tpircavaJ"));
console.log(isPrime(2));
console.log(isPrime(9));
console.log(isPrime(11));
console.log(isPrime(25));
