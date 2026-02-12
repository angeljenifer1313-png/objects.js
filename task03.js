function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result = result * i;
    }

    return result;
}

let number = 5;
let answer = factorial(number);

console.log("Factorial of " + number + " is " + answer);