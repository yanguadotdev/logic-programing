// Funcion de orden superior que servira para decorar las demas
// para poder visualizar cuanto tiempo tardo en ejecutarse
export function measureTime(fn) {
  return function (...args) {
    const start = performance.now();
    const result = fn(...args); // Llama a la función original
    const end = performance.now();
    console.log("\n---------------------------------------")
    console.log(result)
    console.log('+++++++++++++++++++++++++++++++++++++++')
    console.log(`${fn.name} tardó: ${(end - start).toFixed(4)} ms`);
    console.log("---------------------------------------\n")
  };
}