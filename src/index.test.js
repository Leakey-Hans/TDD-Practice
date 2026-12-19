import { capitalize, reverseString, calculator, caesarCipher, analyzeArray} from "./index.js";

test('expect first letter to be Uppercase', () => {
    expect(capitalize('word')).toBe('Word')
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("Odin Project")).toBe("tcejorP nidO");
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

test('expect analyzeArray to return object as in example', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
});

test('expect analyzeArray to return with different values', () => {
    expect(analyzeArray([10, 20, 30])).toEqual({
        average: 20,
        min: 10,
        max: 30,
        length: 3
    });
});

test('handles negative numbers', () => {
    expect(analyzeArray([-5, -2, -10, -1])).toEqual({
        average: -4.5,
        min: -10,
        max: -1,
        length: 4
    });
});