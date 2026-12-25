function fib(n) {
    if (n === 0 || n === 1) {
        return n;
    }

    return fib(n - 1) + fib(n - 2); // recursive
}

console.log(fib(10)); // blocking call stack
