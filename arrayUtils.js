(() => {
  const array = [
    4, 5, 1, 9,
    7, 4, 2, 10,
    12, 30, 18, 22
  ]


  // Seleccionar un valor aleatorio dentro de un array
  const randomValue = array[Math.floor(Math.random() * array.length)]
  console.log({ randomValue })
})();

