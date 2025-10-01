import { measureTime } from "./helpers.js";

(() => {
  const array = [
    4, 5, 10, 9,
    7, 4, 22, 10,
    12, 30, 18, 22
  ]


  // Seleccionar un valor aleatorio dentro de un array
  const randomValue = array[Math.floor(Math.random() * (array.length - 1))]
  console.log({ randomValue })

  console.table(array)
  console.log('Lista barejeada')
  const shuffledArray = [...array].sort(() => Math.random() - .5)
  console.table(shuffledArray)




  // Eliminar elementos duplicados dentro de un array
  function removeDuplicates(arr) {
    const withoutDuplicates = new Set(arr)
    return Array.from(withoutDuplicates)
  }

  console.log(removeDuplicates([1, 2, 3, 3, 4, 4, 5, 6, 6, 7, 8, 8, 9]))



  function flattenArray(arr) {
    const flat = []
    for (let item of arr) {
      if (Array.isArray(item)) {
        flat.push(...flattenArray(item))
      } else {
        flat.push(item)
      }
    }

    return flat
  }

  console.log('flatten array: ', flattenArray(
    [4, 5, 12, 1, 45, [4, 22, 5, [3, 3, 12, 44, 10], 18], 96, 10]
  ))

  // Esta función recorre una matriz en zigzag por columnas, de abajo hacia arriba
  // empezando desde la última columna. Por ejemplo, para una matriz 3x4:
  // [1,  2,  3,  4]
  // [5,  6,  7,  8]
  // [9, 10, 11, 12]
  // El recorrido sería: 12 8 4 3 7 11 10 6 2 1 5 9
  function columnTraverse(matrix, { fromBottom = true } = {}) {
    const output = []
    const rows = matrix.length
    const cols = matrix[0].length
    let direction = fromBottom ? 'up' : 'down'
    let row = fromBottom ? rows - 1 : 0
    let col = fromBottom ? cols - 1 : 0

    for (let i = 0; i < rows * cols; i++) {
      output.push(matrix[row][col])

      if (direction === 'up') {
        if (row - 1 < 0) {
          direction = 'down'
          col = fromBottom ? col - 1 : col + 1
        } else {
          row -= 1
        }
      } else {
        if (row + 1 === rows) {
          direction = 'up'
          col = fromBottom ? col - 1 : col + 1
        } else {
          row += 1
        }
      }
    }

    return output
  }
  const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
  ];
  const result = columnTraverse(matrix);
  console.log('first traverse zigzag from bottom-right: ', result.join(" "));
  console.log('second traverse from top-left: ', columnTraverse(matrix, { fromBottom: false }).join(' '))

});


(() => {
  // Esta función recorre una matriz por filas horizontalmente de abajo hacia arriba
  // empezando desde la última columna de la ultima fila.
  //
  // Por ejemplo, para una matriz 3x4:
  // 1,  2,  3,  4
  // 5,  6,  7,  8
  // 9, 10, 11, 12
  //
  // El recorrido sería: 12 11 10 9 8 7 6 5 4 3 2 1
  function reverseTraverse(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const output = [];
    let index = 0;

    for (let row = rows - 1; row >= 0; row--) {
      for (let col = cols - 1; col >= 0; col--) {
        output[index++] = matrix[row][col];
      }
    }
    return output;
  }

  const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
  ];

  const result = reverseTraverse(matrix); // 12 11 10 9 8 7 6 5 4 3 2 1
  console.log('reverse-traverse: ', result.join(" "));




  function reverseZigZagTraverse(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const output = [];
    let col = cols - 1
    let direction = 'left'
    let index = 0;

    for (let row = rows - 1; row >= 0; row--) {
      for (let j = 0; j < cols; j++) {
        output[index++] = matrix[row][col];
        if (direction === 'left') {
          if (col - 1 < 0) {
            direction = 'right'
          } else {
            col -= 1
          }
        } else {
          if (col + 1 === cols) {
            direction = 'left'
          } else {
            col += 1
          }
        }
      }
    }
    return output;
  }

  const zigzagResult = reverseZigZagTraverse(matrix); // 12 11 10 9 5 6 7 8 4 3 2 1
  console.log('reverse-traverse-zigzag: ', zigzagResult.join(" "));
});



(() => {
  // Esta función realiza la transposicion de una matriz
  //
  // Por ejemplo, para una matriz 3x4:
  // 1, 2, 3,
  // 4, 5, 6,
  // 7, 8, 9
  //
  // La matriz rotada sería:
  // 1 4 7
  // 2 5 8
  // 3 6 9
  //
  // La función utiliza la técnica de transposición de matrices para realizar la rotación.
  // Primero transponemos la matriz original, luego la invertimos horizontalmente.
  function transposeMatrix(matrix) {
    const rows = matrix.length
    const cols = matrix[0].length

    const result = []

    for (let i = 0; i < cols; i++) {
      result.push([])
      for (let row = 0; row < rows; row++) {
        result[i].push(matrix[row][i])
      }
    }

    return result
  }

  let originalMatrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];

  const transformedMatrix = transposeMatrix(originalMatrix)
  console.log('transpoed matrix: ')
  for (let row of transformedMatrix) {
    console.log(row.join(' '))
  }
});

(() => {
  // Esta función refleja una matriz sobre su diagonal secundaria que va desde su esquina
  // superior derecha hasta su esquina inferior izquierda.
  //
  // Por ejemplo, para una matriz 4x4:
  // [1,  2,  3,  4]
  // [5,  6,  7,  8]
  // [9, 10, 11, 12]
  // [13, 14, 15, 16]
  //
  // La matriz reflejada seria:
  // [16,  12,  8, 4]
  // [15,  11, 7, 3]
  // [14,  10, 6, 2]
  // [13, 9, 5, 1]
  //
  function reflectOverDiagonal(matrix) {
    const size = matrix.length
    let col = size - 1
    let row = size - 1
    const result = []

    for (let i = 0; i < size; i++) {
      result.push([])
      for (let j = 0; j < size; j++) {
        result[i].push(matrix[row - j][col - i])
      }
    }

    return result
  }



  let squareMatrix = [
    [1, 2, 3, 7],
    [4, 5, 6, 3],
    [7, 8, 9, 1],
    [12, 10, 22, 15]
  ]

  const reflectFromMatrix = reflectOverDiagonal(squareMatrix)

  console.log('reflect matrix: ')
  for (let row of reflectFromMatrix) {
    console.log(row.join(' '))
  }

});



(() => {
  // find valid positions for placing new pieces on a chessboard

  function evaluateMove(board, row, col) {
    // The first way to do it
    return (
      board[row][col] === 'E' &&
      (
        row > 0 && board[row - 1][col] === 'E' ||
        row < board.length - 1 && board[row + 1][col] === 'E' ||
        col > 0 && board[row][col - 1] === 'E' ||
        col < board[0].length - 1 && board[row][col + 1] === 'E'
      )
    )


    // Another way to do it
    if (board[row][col] !== 'E') {
      return false
    }
    // directions: top - right - bottom - left
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]
    for (let [dx, dy] of directions) {
      let newRow = row + dx
      let newCol = col + dy
      if (
        newRow >= 0 && newRow < board.length &&
        newCol >= 0 && newCol < board[0].length &&
        board[newRow][newCol] === 'E'
      ) {
        return true
      }
    }
    return false
  }

  const board = [
    ['P', 'E', 'E', 'P'],
    ['E', 'P', 'E', 'P'],
    ['P', 'E', 'P', 'P'],
    ['P', 'E', 'P', 'E']
  ];

  // const positions = board.map((row, i) => row.map((col, j) => [i, j])) 
  console.log('valid positions')
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (evaluateMove(board, i, j)) {
        console.log(`position row: ${i} - col: ${j}`)
      }
    }
  }
});


(() => {
  // Find the highest altitude in a grid
  function findPeakAltitude(grid, startRow, startCol) {
    let rows = grid.length;
    let cols = grid[0].length;
    let altitude = grid[startRow][startCol];
    let directions = [[-1, 0], [0, 1], [1, 0], [0, -1], [-1, -1], [1, 1]];

    for (let dir of directions) {
      let newRow = startRow + dir[0];
      let newCol = startCol + dir[1];
      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && grid[newRow][newCol] > altitude) {
        altitude = grid[newRow][newCol];
      }
    }
    return altitude;
  }

  const mountain = [
    [1, 2, 3],
    [2, 5, 7],
    [4, 6, 9]
  ];

  console.log('find peak altitude 1-0: ', findPeakAltitude(mountain, 1, 0)); // 6
  console.log('find peak altitude 1-1: ', findPeakAltitude(mountain, 1, 1)); // 9
  console.log('find peak altitude 1-2: ', findPeakAltitude(mountain, 1, 2)); // 9
  console.log('find peak altitude 0-2: ', findPeakAltitude(mountain, 0, 2)); // 7
});

(() => {

  // Find the path of highest altitudes in a grid
  function pathTraverse(grid, startRow, startCol) {
    const rows = grid.length
    const cols = grid[0].length
    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1]
    ]

    const path = [[startRow, startCol]]

    let currMax = grid[startRow][startCol]

    while (true) {
      let nextRow = -1, nextCol = -1

      for (let [dx, dy] of directions) {
        let newRow = startRow + dx
        let newCol = startCol + dy

        if (newRow < 0 || newRow >= rows || newCol < 0 || newCol >= cols) continue
        if (grid[newRow][newCol] > currMax) {
          nextRow = newRow
          nextCol = newCol
          currMax = grid[newRow][newCol]
        }
      }

      if (currMax <= grid[startRow][startCol]) break

      startRow = nextRow
      startCol = nextCol
      path.push([nextRow, nextCol])
    }

    return path;
  }

  const mountain = [
    [1, 2, 30],
    [4, 5, 6],
    [7, 8, 9]
  ]

  const result = pathTraverse(mountain, 0, 0)
  console.log(result.join(' - '))
});

(() => {
  // Zigzag traversal of a matrix
  //
  // For example, for a matrix 3x4:
  // 1,  2,  3,  4
  // 5,  6,  7,  8
  // 9, 10, 11, 12
  //
  // The zigzag traversal would be: 1 2 5 9 6 3 4 7 10 11 8 12
  //
  function zigzagDiagonalTraversal(matrix) {
    const rows = matrix.length
    const cols = matrix[0].length
    let direction = 'up'
    let row = 0, col = 0
    const traversal = []

    for (let i = 0; i < rows * cols; i++) {
      traversal.push(matrix[row][col])

      if (direction === 'up') {
        if (col === cols - 1) {
          row += 1
          direction = 'down'
        } else if (row === 0) {
          col += 1
          direction = 'down'
        } else {
          row -= 1
          col += 1
        }
      } else {
        if (row === rows - 1) {
          col += 1
          direction = 'up'
        } else if (col === 0) {
          row += 1
          direction = 'up'
        } else {
          row += 1
          col -= 1
        }
      }
    }

    return traversal
  }


  const exampleMatrix = [
    [1, -2, 3, -4],
    [5, -6, 7, 8],
    [-9, 10, -11, 12]
  ];

  console.log('zigzag diagonal traversal: ', zigzagDiagonalTraversal(exampleMatrix)) // 1 -2 5 -9 6 3 -4 7 10 -11 8 12
});



(() => {
  function spiralTraverse(grid, n = undefined) {
    const rows = grid.length
    const cols = grid[0].length

    let direction = 'right'
    let row = 0, col = 0
    const traversal = []
    let depthV = 0, depthH = 0
    let edges = 0

    for (let i = 0; i < rows * cols; i++) {
      traversal.push(grid[row][col])

      if (direction === 'right') {
        if (col + depthH >= cols - 1) {
          row += 1
          direction = 'down'

          edges++ // count edges to know when to break the loop
        } else {
          col += 1
        }
      } else if (direction === 'down') {
        if (row + depthV >= rows - 1) {
          col -= 1
          direction = 'left'
          depthV += 1

          edges++
        } else {
          row += 1
        }
      } else if (direction === 'left') {
        if (col - depthH <= 0) {
          row -= 1
          direction = 'up'
          depthH += 1

          edges++
        } else {
          col -= 1
        }
      } else {
        if (row - depthV <= 0) {
          col += 1
          direction = 'right'

          edges++
        } else {
          row -= 1
        }
      }

      // Each layer is equivalent to 4 edges, so when the layers traversed are 4, it will have made a complete turn.
      // Then when n * 4 will be equivalent to the number of layers, it will break the loop.
      if (n && edges === n * 4) break
    }


    return traversal;
  }



  const numbers = [
    [1, 2, 3, 4, 5, 6],
    [7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24],
    [25, 26, 27, 28, 29, 30],
    [31, 32, 33, 34, 35, 36],
    [37, 38, 39, 40, 41, 42],
    [43, 44, 45, 46, 47, 48]
  ]

  const vowels = [
    ['a', 'b', 'c', 'd'],
    ['e', 'f', 'g', 'h'],
    ['i', 'j', 'k', 'l'],
    ['m', 'n', 'o', 'p'],
    ['q', 'r', 's', 't'],
    ['u', 'v', 'w', 'x'],
  ];

  const measureSquareTraverse = measureTime(spiralTraverse)

  measureSquareTraverse(vowels)

});


(() => {
  function interleaveMatrices(matrixA, matrixB, submatrixCoords) {
    let [
      [startRowA, endRowA, startColA, endColA],
      [startRowB, endRowB, startColB, endColB]
    ] = submatrixCoords

    let numbRows = endRowA - startRowA + 1
    let numbColsA = endColA - startColA + 1
    let numbColsB = endColB - startColB + 1

    const getSubmatrix = (matrix, numbCols, startRow, startCol) => {
      let submatrix = []
      for (let i = 0; i < numbRows; i++) {
        submatrix.push([])
        for (let j = 0; j < numbCols; j++) {
          submatrix[i].push(matrix[startRow + i - 1][startCol + j - 1])
        }
      }
      return submatrix
    }

    const submatrixA = getSubmatrix(matrixA, numbColsA, startRowA, startColA)
    const submatrixB = getSubmatrix(matrixB, numbColsB, startRowB, startColB)

    const interwovenMatrix = []
    for (let i = 0; i < submatrixA.length; i++) {
      interwovenMatrix.push([])
      for (let j = 0; j < submatrixA[0].length; j++) {
        interwovenMatrix[i].push(submatrixA[i][j])
        interwovenMatrix[i].push(submatrixB[i][j])
      }
    }

    return interwovenMatrix;
  }

  // Example usage
  const A = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
  ];

  const B = [
    [11, 12, 13],
    [14, 15, 16],
    [17, 18, 19]
  ];

  const submatrixCoords = [[2, 3, 2, 3], [1, 2, 1, 2]];

  console.log(interleaveMatrices(A, B, submatrixCoords));
  // Output should be:
  // [
  //    [6, 11, 7, 12],
  //    [10, 14, 11, 15]
  // ]
});


(() => {

  // Find the nearest number to target inside of list
  function findClosest(list, target) {
    let nearest = list[0]
    let minDifference = Math.abs(list[0] - target)

    for (let i = 0; i < list.length; i++) {
      let difference = Math.abs(list[i] - target)
      if (difference === 0) return list[i]
      if (difference < minDifference) {
        nearest = list[i]
        minDifference = difference
      }
    }
    return nearest
  }


  // example
  const numbers = [1, 3, 5, 7, 9, 11, 13, 15];
  const target = 8
  console.log(`Nearest to ${target} is : ${findClosest(numbers, target)}`) // 7

  // * ----------------------------------------------------------------------- *

  //! TODO Find the closest previous and subsequent values to a target number
  // Find el mayor valor menor que el target y el menor valor mayor que el target
  function findClosestValues(list, target) {
    list.sort((a, b) => a - b)

    let left = 0
    let right = list.length - 1
    let pos = list.length // asume que target es mayor que todos los elementos de list

    while (left <= right) {
      let mid = Math.floor((left + right) / 2)
      if (list[mid] < target) {
        left = mid + 1
      } else {
        right = mid - 1
        pos = mid
      }
    }

    let leftCandidate = null
    if (pos > 0) {
      leftCandidate = list[pos - 1] !== target ? list[pos - 1] : null
    }

    let rightCandidate = null
    while (pos < list.length && list[pos] === target) {
      pos++
    }

    if (pos < list.length) {
      rightCandidate = list[pos]
    }

    return [
      leftCandidate || '-',
      target,
      rightCandidate || '-'
    ]


  }

  // example
  const listNumbers = [1, 3, 3, 5, 6, 8, 8, 8, 11, 13, 14];
  const targetNumber = 14
  console.log(`El mayor numero menor que ${targetNumber} y el menor numero mayor que ${targetNumber}`)
  console.log(findClosestValues(listNumbers, targetNumber))


  function binarySearch(arr, target) {
    let start = 0
    let end = arr.length - 1

    while (start <= end) {
      let mid = Math.floor((start + end) / 2)

      if (arr[mid] === target) {
        return true
      } else if (arr[mid] < target) {
        start = mid + 1
      } else {
        end = mid - 1
      }
    }

    return false
  }

  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  console.log('binary search: ', binarySearch(arr, 11), 'should be false')
  console.log('binary search: ', binarySearch(arr, 5), 'should be true')
  console.log('binary search: ', binarySearch(arr, 1), 'should be true')

})();


(() => {

  // RESUMEN DEL PROBLEMA
  // Tienes dos arreglos, A y B, que tienen la misma longitud.Tu objetivo es construir un nuevo arreglo C, donde cada elemento de C se obtiene de A, pero siguiendo una regla especial basada en B.

  // Reglas para construir C
  // Para cada posición i en el arreglo B, debes encontrar el valor más cercano
  //   B[i] dentro del mismo arreglo B.
  // Una vez encontrado ese valor más cercano(digamos que está en la posición 𝑗
  // el valor de C[i] será A[j].
  // Básicamente, en C[i] colocamos el valor de A en la posición donde está el número más cercano a B[i].
  function basicReplace(A, B) {
    // Paso 1: Guardamos los índices originales de B y ordenamos
    const originalIndex = B.map((val, idx) => ({ val, idx }))
      .sort((a, b) => a.val - b.val);


    // Paso 2: Creamos una función para encontrar el índice más cercano
    const closestIndex = (target) => {
      let nearestIndex = 0
      let minimunDifference = Infinity
      for (let i = 0; i < originalIndex.length; i++) {
        let difference = Math.abs(originalIndex[i].val - target)
        if (originalIndex[i].val !== target && difference < minimunDifference) {
          nearestIndex = originalIndex[i].idx
          minimunDifference = difference
        }
      }

      return nearestIndex
    };

    // Paso 3: Construimos el array C
    return B.map(bi => A[closestIndex(bi)]);
  }


  // Example usage
  let A = [10, 20, 30, 40, 50];
  let B = [7, 5, 1, 2, 4];
  let result = basicReplace(A, B);
  console.log(result); // [20, 50, 40, 30, 20]

  // Optimized
  function optimizedReplace(A, B) {
    // Paso 1: Guardar los índices originales de B y ordenar por valor
    const originalIndex = B.map((val, idx) => ({ val, idx }))
      .sort((a, b) => a.val - b.val);

    // Paso 2: Función para encontrar el índice más cercano usando búsqueda binaria
    const closestIndex = (target) => {
      let left = 0;
      let right = originalIndex.length - 1;
      let pos = originalIndex.length; // Inicialmente, asume que el target es mayor que todos

      // Búsqueda binaria para encontrar el primer elemento >= target
      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (originalIndex[mid].val < target) {
          left = mid + 1;
        } else {
          right = mid - 1;
          pos = mid;
        }
      }

      // Candidato izquierdo (más grande menor que target)
      let leftCandidate = null;
      if (pos > 0) {
        leftCandidate = originalIndex[pos - 1];
        if (leftCandidate.val === target) {
          leftCandidate = null; // Excluir iguales
        }
      }

      // Candidato derecho (primer elemento mayor que target, saltando iguales)
      let rightCandidate = null;
      while (pos < originalIndex.length && originalIndex[pos].val === target) {
        pos++;
      }
      if (pos < originalIndex.length) {
        rightCandidate = originalIndex[pos];
      }

      // Recolectar candidatos válidos
      const candidates = [];
      leftCandidate && candidates.push(leftCandidate);
      rightCandidate && candidates.push(rightCandidate);

      if (candidates.length === 0) return 0; // Caso extremo no esperado

      // Encontrar el candidato más cercano, priorizando el izquierdo en empates
      // let nearest = candidates[0];
      // let minDiff = Math.abs(nearest.val - target);
      // for (let i = 1; i < candidates.length; i++) {
      //   const diff = Math.abs(candidates[i].val - target);
      //   if (diff < minDiff) {
      //     nearest = candidates[i];
      //     minDiff = diff;
      //   }
      // }
      // return nearest.idx;


      let [nearestLeft, nearestRight] = candidates
      let minDiffLeft = nearestLeft && Math.abs(nearestLeft.val - target)
      let minDiffRight = nearestRight && Math.abs(nearestRight.val - target)
      return minDiffLeft && minDiffRight
        ? minDiffLeft < minDiffRight ? nearestLeft.idx : nearestRight.idx
        : nearestLeft ? nearestLeft.idx : nearestRight.idx

    };

    // Paso 3: Construir y retornar el array resultante
    return B.map(bi => A[closestIndex(bi)]);
  }

  // Example usage
  A = [10, 20, 30, 40, 50];
  B = [7, 5, 1, 2, 4];
  result = optimizedReplace(A, B);
  console.log(result); // [20, 50, 40, 30, 20]

});


(() => {
  function commonElementsShow(list1, list2) {
    const common = []
    for (let num1 of list1) {
      for (let num2 of list2) {
        if (num1 === num2) {
          common.push(num1)
        }
      }
    }

    return common
  }

  function optimizedCommonElementsShow(list1, list2) {
    return [...new Set(list1), ...new Set(list2)]
    // const list1Set = new Set(list1)

    // const common = []
    // for (let num of list2) {
    //   if (list1Set.has(num)) {
    //     common.push(num)
    //   }
    // }

    // return common
  }

  // example
  const list1 = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18,
    19, 20, 21, 22, 23, 24, 25, 26,
    27, 28, 29, 30, 31, 32, 33, 34,
    35, 36, 37, 38, 39, 40, 41, 42,
  ]
  const list2 = [
    3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16,
    17, 18, 19, 20, 21, 22,
    23, 24, 25, 26, 27, 28,
    29, 30, 31, 32, 33, 34, 35,
    36, 37, 38, 39, 40, 41, 42,
    43, 44, 45, 46, 47, 48, 49, 50
  ]
  const measureCommonElements = measureTime(commonElementsShow)
  measureCommonElements(list1, list2)
  const measureOptmizedCommonElements = measureTime(optimizedCommonElementsShow)
  measureOptmizedCommonElements(list1, list2)
});