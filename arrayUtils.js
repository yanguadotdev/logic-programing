(() => {
  const array = [
    4, 5, 10, 9,
    7, 4, 22, 10,
    12, 30, 18, 22
  ]


  // Seleccionar un valor aleatorio dentro de un array
  const randomValue = array[Math.floor(Math.random() * array.length)]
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
  // Esta función recorre una matriz por filas hroizontalmente, de abajo hacia arriba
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
  // Esta función rota una matriz en 90 grados en sentido antihorario.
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
  const testMatrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
  ];

  console.log("Original Matrix:");
  console.table(testMatrix);

  const transposed = transposeMatrix(testMatrix);
  console.log("\nTransposed Matrix:");
  console.table(transposed);

  const reflected = reflectOverDiagonal(testMatrix);
  console.log("\nReflected Over Secondary Diagonal:");
  console.table(reflected);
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
  // La matriz refleccionada sería:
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
})

(() => {
  console.log("\n=== Array Manipulation Tests ===");
  
  // Test flatten array
  const nestedArray = [1, [2, 3, [4, 5]], 6, [7, [8, 9]]];
  console.log("\nFlatten Array Test:");
  console.log("Original:", nestedArray);
  console.log("Flattened:", flattenArray(nestedArray));

  // Test remove duplicates
  const arrayWithDuplicates = [1, 2, 2, 3, 3, 3, 4, 5, 5];
  console.log("\nRemove Duplicates Test:");
  console.log("Original:", arrayWithDuplicates);
  console.log("Without duplicates:", removeDuplicates(arrayWithDuplicates));

  // Test column traverse
  const traverseMatrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];
  console.log("\nColumn Traverse Test:");
  console.table(traverseMatrix);
  console.log("From bottom-right:", columnTraverse(traverseMatrix).join(" "));
  console.log("From top-left:", columnTraverse(traverseMatrix, { fromBottom: false }).join(" "));
})();