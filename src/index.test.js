import { capitalize, reverseString, calculator, caesarCipher} from "./index.js";

test('expect first letter to be Uppercase', () => {
    expect(capitalize('word')).toBe('Word')
});

test('expect string to be reversed', () => {
    expect(reverseString("hello")).toBe("olleh");
});

test('expect calculator object add method to return correct values', () => {
    expect(calculator.add(3, 4)).toBe(7);
});

test('expect calc obj divide method to return correct value', () => {
    expect(calculator.divide(4, 2)).toBe(2);
});

test('expect calc obj subtract method to return correct value', () => {
    expect(calculator.subtract(3, 5)).toBe(-2);
});

test('expect calc obj multiply method to return correct value', () => {
    expect(calculator.multiply(3, 5)).toBe(15);
});

test('expect caesarCipher to wrap around', () => {
    expect(caesarCipher("xyz", 3)).toBe('abc')
});

test('expect caesarCipher to preserve cases', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('expect caesarCipher to preserve punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

