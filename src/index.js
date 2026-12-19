import "./styles.css"

function capitalize(word) {
    const firstLetterUpper = word[0].toUpperCase() + word.slice(1);
    return firstLetterUpper;
}

function reverseString(string) {
    return string
                .split('')
                .reverse()
                .join('')
}

const calculator = {
    add(a, b){
        return a + b
    },
    subtract(a, b) {
        return a - b
    }, 
    multiply(a, b) {
        return a * b
    },
    divide(a, b) {
        return a / b
    }
}

function caesarCipher(str, shiftFactor) {
    const strCharacters = str.split('')
    let result = ""

    for (const char of strCharacters) {
        const code = char.charCodeAt(0)

        if (code >= 65 && code <= 90) {
            
        } else if (code >= 97 && code <= 122) {

        } else {

        }
    }
}

export { capitalize, reverseString, calculator, caesarCipher}