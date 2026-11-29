"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implement a function named `fibonacci` that accepts an argument `n`
function fibonacci(n) {
    let prev = 0;
    let curr = 1;
    // Each step moves both values forward by one position
    for (let i = 0; i < n; i++) {
        const next = prev + curr;
        prev = curr;
        curr = next;
    }
    return prev;
}
console.log(fibonacci(0)); // 0
console.log(fibonacci(1)); // 1
console.log(fibonacci(5)); // 5
console.log(fibonacci(10)); // 55
console.log(fibonacci(15)); // 610
