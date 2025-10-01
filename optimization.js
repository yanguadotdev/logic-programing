import { measureTime } from "./helpers.js";

(() => {
  // This function should accept an array as an input and compute an intriguing property related to contiguous blocks within the array.

  // More specifically, you must select a particular integer, k, from the array.Once you've selected k, the function should remove all occurrences of k from the array, thereby splitting it into several contiguous blocks or remaining sub-arrays. A unique feature of k is that it is chosen such that the maximum length among these blocks is minimized.

  // For instance, consider the list[1, 2, 2, 3, 1, 4, 4, 4, 1, 2, 5].If we eliminate all instances of 2(our k), the remaining blocks would be[1], [3, 1, 4, 4, 4, 1], [5], with the longest containing 6 elements.Now, if we instead remove all instances of 1, the new remaining blocks would be[2, 2, 3], [4, 4, 4], [2, 5], the longest of which contains 3 elements.As such, the function should return 1 in this case, as it leads to a minimally maximal block length.
  function minimalMaxBlockBruteforce(array) {
    let minMaxBlockSize = Number.MAX_VALUE; // Largest positive number in JavaScript, approximately 1.79E+308
    let minNum = -1;

    const uniqueElements = new Set(array);

    uniqueElements.forEach(num => {  // Avoid duplicates.
      const indices = [];
      for (let i = 0; i < array.length; i++) {
        if (array[i] === num) {
          indices.push(i);
        }
      }

      indices.unshift(-1); // Insert -1 at first index
      indices.push(array.length);

      let maxBlockSize = 0;
      for (let i = 1; i < indices.length; i++) {
        maxBlockSize = Math.max(maxBlockSize, indices[i] - indices[i - 1] - 1);
      }

      if (maxBlockSize < minMaxBlockSize) {
        minMaxBlockSize = maxBlockSize;
        minNum = num;
      }
    });

    return minNum;
  }


  // Entrada: Un array de números enteros.

  //   Proceso:
  //      Para cada número 𝑘
  //      k en el array:
  //        Se eliminan todas sus apariciones.
  //        Esto divide el array en varios sub - arrays contiguos(bloques).
  //        Se calcula la longitud del bloque más grande resultante.
  //        Se elige el k que minimice esta longitud máxima.

  //   Salida: El número k que genera la partición con la menor longitud máxima de bloque.



  // Performance utilization of Map
  function minimalMaxBlock(array) {
    // Mapa para almacenar la última posición en la que apareció cada número
    const lastOccurrence = new Map();

    // Mapa para almacenar el tamaño máximo de los bloques de cada número
    const maxBlockSizes = new Map();

    // Recorremos el array para calcular los bloques intermedios
    for (let i = 0; i < array.length; i++) {
      const num = array[i];

      // Si el número aparece por primera vez, guardamos su primer bloque
      if (!lastOccurrence.has(num)) {
        maxBlockSizes.set(num, i); // El primer bloque es desde el inicio hasta su primera aparición
      } else {
        // Si ya apareció antes, calculamos el tamaño del bloque entre dos apariciones consecutivas
        const blockSize = i - lastOccurrence.get(num) - 1;
        // Guardamos el máximo tamaño de bloque encontrado para ese número
        maxBlockSizes.set(num, Math.max(maxBlockSizes.get(num), blockSize));
      }

      // Actualizamos la última aparición del número
      lastOccurrence.set(num, i);
    }

    // Consideramos el bloque final después de la última aparición de cada número
    lastOccurrence.forEach((pos, num) => {
      const blockSize = array.length - pos - 1; // Tamaño del bloque desde la última aparición hasta el final
      maxBlockSizes.set(num, Math.max(maxBlockSizes.get(num), blockSize));
    });

    // Buscamos el número cuyo tamaño máximo de bloque sea el menor posible
    let minNum = -1;
    let minBlockSize = Number.MAX_VALUE;

    maxBlockSizes.forEach((blockSize, num) => {
      if (blockSize < minBlockSize) {
        minBlockSize = blockSize;
        minNum = num;
      }
    });

    return minNum;
  }

  const arr = [1, 2, 2, 3, 1, 4, 4, 4, 1, 2, 5]
  // Envuelve la función en measureTime para medir su tiempo de ejecución
  const measureMinimalMaxBlock = measureTime(minimalMaxBlock);
  measureMinimalMaxBlock(arr); // 1


})();