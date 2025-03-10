(() => {
  /**
   * Map methods
   * set: agregar o actualizar par clave - valor
   * has: verificar si existe cualquier clave
   * get: obtener el valor asociado a cierta clave
   */

  const countries = new Map([
    ["France", "Paris"],
    ["Spain", "Madrid"],
    ["Italy", "Rome"],
    ["Germany", "Berlin"],
    ["United Kingdom", "London"],
    ["Portugal", "Lisbon"],
    ["Netherlands", "Amsterdam"],
    ["Belgium", "Brussels"],
    ["Switzerland", "Bern"],
    ["Austria", "Vienna"]
  ])

  for (let [key, value] of countries.entries()) {
    console.log(key, value)
  }
})()