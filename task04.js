function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

let text = "Hello";
let result = reverseString(text);

console.log("Original String: " + text);
console.log("Reversed String: " + result);