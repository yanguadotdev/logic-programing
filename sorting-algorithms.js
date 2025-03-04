
// Algoritmos de Ordenamiento

// Funcion de orden superior que servira para decorar las demas funciones de algoritmos de ordenamiento
// para poder visualizar cuanto tiempo tardo en ejecutarse
function measureTime(fn) {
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


(() => {
  // BUBBLE SORT
  /**
   * es un algoritmo de ordenamiento que compara pares de elementos adyacentes en la lista y los intercambia si están en el orden incorrecto.
   */
  function Bubblesort(arr) {
    const cloneArr = [...arr]
    let n = cloneArr.length
    let swapped

    do {
      swapped = false

      for (let i = 0; i < n - 1; i++) {
        if (cloneArr[i] > cloneArr[i + 1]) {
          [cloneArr[i], cloneArr[i + 1]] = [cloneArr[i + 1], cloneArr[i]]
          swapped = true
        }
      }
      n--
    } while (swapped);
    return cloneArr
  }

  const measureBubblesort = measureTime(Bubblesort);

  measureBubblesort(
    [5, 3, 8, 4, 2] // [2, 3, 4, 5, 8]
  )

  measureBubblesort(
    [12, 6, 4, 10, 1, 20, 14, 12, 0, 1, 7] // [0, 1, 1, 4, 5, 6, 7, 8, 10, 12, 12, 20]
  )

  measureBubblesort(
    [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  )

  measureBubblesort(
    Array.from({ length: 10000 }, () => Math.floor(Math.random() * 10000))
  )

})();

console.log('\n'.repeat(4));

(() => {
  // SELECTION SORT
  /**
   * es un algoritmo de ordenamiento que funciona seleccionando el elemento más pequeño de la lista y colocándolo en la posición correcta en cada iteración.
   */

  function selectionSort(arr) {
    const cloneArr = [...arr]
    const n = cloneArr.length

    for (let i = 0; i < n - 1; i++) {
      let swapped = false
      let minIndex = i
      for (let j = i + 1; j < n; j++) {
        if (cloneArr[j] < cloneArr[minIndex]) {
          minIndex = j
          swapped = true
        }
      }

      if (minIndex !== i) {
        [cloneArr[i], cloneArr[minIndex]] = [cloneArr[minIndex], cloneArr[i]]
      }

      if (!swapped) break
    }

    return cloneArr
  }

  const measureSelectionSort = measureTime(selectionSort)
  measureSelectionSort(
    [5, 3, 8, 4, 2] // [2, 3, 4, 5, 8]
  )

  measureSelectionSort(
    [12, 6, 4, 10, 1, 20, 14, 12, 0, 1, 7] // [0, 1, 1, 4, 5, 6, 7, 8, 10, 12, 12, 20]
  )

  measureSelectionSort(
    [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  )

  measureSelectionSort(
    Array.from({ length: 10000 }, () => Math.floor(Math.random() * 10000))
  )
})();


console.log('\n'.repeat(4));


(() => {
  // QUICKSORT
  /**
   * es un algoritmo de ordenamiento que funciona seleccionando un elemento pivote y particionando la lista en dos sublistas: una con elementos menores que el pivote y otra con elementos mayores. Luego, se aplica recursivamente el mismo proceso a las sublistas.
   */
  function quickSort(arr) {
    if (arr.length <= 1) return arr

    const pivot = arr[Math.floor(arr.length / 2)]
    const left = arr.filter(x => x < pivot)
    const middle = arr.filter(x => x === pivot)
    const right = arr.filter(x => x > pivot)

    return [...quickSort(left), ...middle, ...quickSort(right)]
  }

  const measureQuickSort = measureTime(quickSort)

  measureQuickSort(
    [5, 3, 8, 4, 2] // [2, 3, 4, 5, 8]
  )

  measureQuickSort(
    [12, 6, 4, 10, 1, 20, 14, 12, 0, 1, 7] // [0, 1, 1, 4, 5, 6, 7, 8, 10, 12, 12, 20]
  )

  measureQuickSort(
    [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  )

  measureQuickSort(
    Array.from({ length: 10000 }, () => Math.floor(Math.random() * 10000))
  )
})();

console.log('\n'.repeat(4))