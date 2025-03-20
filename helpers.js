// Funcion de orden superior que servira para decorar las demas
// para poder visualizar cuanto tiempo tardo en ejecutarse
export function measureTime(fn) {
  return function (...args) {
    const start = performance.now();
    const result = fn(...args); // Llama a la función original
    const end = performance.now();
    const message = `${fn.name} tardó: ${(end - start).toFixed(4)} ms`
    console.log("\n", "-".repeat(message.length))
    console.log(result)
    console.log('+'.repeat(message.length))
    console.log(message);
    console.log("+".repeat(message.length),"\n")
  };
}