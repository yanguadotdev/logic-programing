// Entendiendo el concepto de Recursividad


// Creando la funcion que calcula el Factorial de un numero n
(() => {
  function factorial(n) {
    if (n <= 0) return 0
    if (n === 1) return 1
    return n * factorial(n - 1)
  }

  console.log(factorial(0))
  console.log(factorial(-3))
  console.log(factorial(5))
  console.log(factorial(10))
  console.log(factorial(12))
  console.log(factorial(15))
});

// Creando la funcion que calcula el Fibonacci de un numero n
(() => {
  function fibonacci(n) {
    if (n <= 0) return 0
    if (n <= 2) return 1

    return fibonacci(n - 1) + fibonacci(n - 2)
  }

  console.log(fibonacci(0))
  console.log(fibonacci(2))
  console.log(fibonacci(5))
  console.log(fibonacci(10))
  console.log(fibonacci(12))
  console.log(fibonacci(15))
  console.log(fibonacci(20))
  console.log(fibonacci(50))
});


// Creando funcion optimizada de Fibonacci aplicando memoizacion
(() => {
  const memo = [0, 1, 1]
  function fibonacciWithMemo(n) {
    if (n <= 0) return 0
    if (memo[n]) return memo[n]
    memo[n] = fibonacciWithMemo(n - 1) + fibonacciWithMemo(n - 2)
    return memo[n]
  }

  console.log(fibonacciWithMemo(50))
  console.log(fibonacciWithMemo(80))
  console.log(fibonacciWithMemo(100))
  console.log(fibonacciWithMemo(500))
  console.log(fibonacciWithMemo(800))
})();