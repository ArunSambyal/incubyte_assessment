/**
 * String Calculator function that implements the Incubyte TDD Kata requirements
 * @param {string} input - String containing numbers and delimiters
 * @returns {number} - Sum of the numbers
 * @throws {Error} - When negative numbers are found
 */
const add = (input) => {
  // Return 0 for empty string
  if (!input || input.trim() === '') {
    return 0;
  }

  // Check for custom delimiter
  let delimiters = [',', '\n'];
  let numbersString = input;

  if (input.startsWith('//')) {
    const delimiterEndIndex = input.indexOf('\n');
    if (delimiterEndIndex !== -1) {
      const customDelimiter = input.substring(2, delimiterEndIndex);
      delimiters = [customDelimiter, ',', '\n'];
      numbersString = input.substring(delimiterEndIndex + 1);
    }
  }

  // Split by all delimiters, then filter out empty strings
  const delimiterRegex = new RegExp(`[${delimiters.join('')}]`);
  const numbers = numbersString
    .split(delimiterRegex)
    .filter(num => num.trim() !== '')
    .map(num => parseInt(num.trim(), 10));

  // Check for negative numbers
  const negativeNumbers = numbers.filter(num => num < 0);
  if (negativeNumbers.length > 0) {
    throw new Error(`negative numbers not allowed ${negativeNumbers.join(',')}`);
  }

  // Return sum of all numbers
  return numbers.reduce((sum, num) => sum + num, 0);
};

module.exports = { add };
