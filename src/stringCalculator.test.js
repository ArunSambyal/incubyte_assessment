const { add } = require('./stringCalculator.js');

describe('String Calculator', () => {
  describe('Basic functionality', () => {
    test('should return 0 for empty string', () => {
      expect(add('')).toBe(0);
      expect(add('   ')).toBe(0);
    });

    test('should return the number if only one number is provided', () => {
      expect(add('1')).toBe(1);
      expect(add('42')).toBe(42);
      expect(add('0')).toBe(0);
    });

    test('should return sum for comma-separated numbers', () => {
      expect(add('1,2')).toBe(3);
      expect(add('1,2,3')).toBe(6);
      expect(add('10,20,30')).toBe(60);
    });
  });

  describe('Newline delimiter support', () => {
    test('should handle newlines as delimiters', () => {
      expect(add('1\n2,3')).toBe(6);
      expect(add('1\n2\n3')).toBe(6);
      expect(add('1,2\n3,4')).toBe(10);
    });
  });

  describe('Custom delimiter support', () => {
    test('should support custom delimiters in format //[delimiter]\\n[numbers...]', () => {
      expect(add('//;\n1;2')).toBe(3);
      expect(add('//|\n1|2|3')).toBe(6);
      expect(add('//.\n1.2.3.4')).toBe(10);
    });

    test('should handle custom delimiters with mixed delimiters', () => {
      expect(add('//;\n1;2,3')).toBe(6);
      expect(add('//|\n1|2\n3')).toBe(6);
    });
  });

  describe('Negative number handling', () => {
    test('should throw exception with message for negative numbers', () => {
      expect(() => add('-1')).toThrow('negative numbers not allowed -1');
      expect(() => add('1,-2')).toThrow('negative numbers not allowed -2');
      expect(() => add('-1,-2')).toThrow('negative numbers not allowed -1,-2');
      expect(() => add('1,-2,3,-4')).toThrow('negative numbers not allowed -2,-4');
    });
  });

  describe('Edge cases', () => {
    test('should handle multiple consecutive delimiters', () => {
      expect(add('1,,2')).toBe(3);
      expect(add('1\n\n2')).toBe(3);
      expect(add('1,,\n2')).toBe(3);
    });

    test('should handle spaces around numbers', () => {
      expect(add(' 1 , 2 ')).toBe(3);
      expect(add('1 ,2, 3')).toBe(6);
    });

    test('should handle large numbers', () => {
      expect(add('1000,2000,3000')).toBe(6000);
    });
  });
});
