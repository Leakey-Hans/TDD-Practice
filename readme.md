# Testing Practice

A JavaScript testing practice project from [The Odin Project](https://www.theodinproject.com/). The goal of this project is to gain hands-on experience writing unit tests using Jest and applying test-driven development principles.

## Overview

This project involves writing tests for several JavaScript functions and then implementing the functions to make those tests pass. It focuses on understanding how to test individual functions, handle different inputs, and ensure code behaves as expected.

## Features

The project includes the following functions:

- **capitalize** – Takes a string and returns it with the first character capitalized.
- **reverseString** – Takes a string and returns it reversed.
- **calculator** – An object containing basic arithmetic operations: addition, subtraction, multiplication, and division.
- **caesarCipher** – Shifts characters in a string by a given number while preserving letter case and leaving punctuation and spaces unchanged.
- **analyzeArray** – Takes an array of numbers and returns an object containing the average, minimum, maximum, and length of the array.

## Built With

- JavaScript (ES6+)
- Jest – For writing and running unit tests.
- Babel – For handling ES modules with Jest.
- npm – For package management.

## Getting Started

### Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/Leakey-Hans/TDD-Practice
   ```

2. Navigate into the project directory:

   ```bash
   cd testing-practice
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Running Tests

Run the following command to execute the test suite:

```bash
npm test
```

## What I Learned

- Writing and organizing unit tests with Jest.
- Understanding test-driven development (TDD).
- Testing functions against different inputs and edge cases.
- Using Babel to configure Jest for ES module support.
- Writing reliable, predictable, and maintainable JavaScript functions.

## Acknowledgements

This project is part of [The Odin Project – JavaScript Curriculum](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript).

### Something worth Mentioning

[^cipher]: The `caesarCipher` function currently handles shift factors from `1` to `26`. Larger shifts (such as `70`) would require wrapping around using modulo (`shift % 26`) or repeatedly subtracting `26`, though the current implementation passes all stipulated tests.


