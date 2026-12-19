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
        let code = char.charCodeAt(0)

        if (code >= 65 && code <= 90) {
            let shiftedCode = code + shiftFactor
            
            if (shiftedCode > 90) {
                shiftedCode -= 26
                //Previously result += String.fromCharCode(shiftedCode) was here too making duplications in result cause both execute, remove it
            }
            result += String.fromCharCode(shiftedCode)

        } else if (code >= 97 && code <= 122) {
            let upperShiftCode = code + shiftFactor

            if (upperShiftCode > 122) {
                upperShiftCode -= 26
            } 
            result += String.fromCharCode(upperShiftCode)
        } else {
            result += String.fromCharCode(code)
        }
    }
    return result
}

export { capitalize, reverseString, calculator, caesarCipher}