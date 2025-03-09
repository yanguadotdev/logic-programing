(() => {
  // 
  function getNextRow(row) {
    const nextRow = []
    for (let i = 0; i < row.length - 1; i++) {
      nextRow.push(row[i] + row[i + 1])
    }

    return [1, ...nextRow, 1]
  }

  // 
  function pascal(n) {
    const triangle = [
      [1],
      [1, 1]
    ]

    for (let i = 2; i < n; i++) {
      triangle.push(getNextRow(triangle[i - 1]))
    }

    return triangle
  }

  console.log(pascal(18))
})();