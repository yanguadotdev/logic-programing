### Índice de Algoritmos de Arrays y Matrices

#### 1. **Operaciones Básicas con Arrays**
   - **Selección Aleatoria** (`randomValue`)  
     _Obtener un elemento aleatorio de un array._
   - **Barajar Array** (`shuffledArray`)  
     _Reordenar elementos de un array de forma aleatoria (Fisher-Yates)._

#### 2. **Manipulación de Arrays**
   - **Eliminar Duplicados** (`removeDuplicates`)  
     _Remover elementos repetidos usando un `Set`._
   - **Aplanar Array** (`flattenArray`)  
     _Convertir un array multidimensional en un array unidimensional (flat)._

#### 3. **Recorridos en Matrices**
   - **Recorrido por Columnas en Zigzag** (`columnTraverse`)  
     _Recorrer una matriz en zigzag vertical (de arriba/abajo o viceversa)._
   - **Recorrido Inverso** (`reverseTraverse`)  
     _Recorrer una matriz de abajo hacia arriba y de derecha a izquierda._
   - **Recorrido Inverso en Zigzag** (`reverseZigZagTraverse`)  
     _Variante del recorrido inverso con zigzag horizontal._

   - **Recorrido Diagonal en Zigzag** (`zigzagDiagonalTraversal`)  
     _Recorrer una matriz en diagonales alternadas (ej: subir/bajar)._
   - **Recorrido en Espiral** (`spiralTraverse`)  
     _Recorrer una matriz en espiral (capas concéntricas)._

#### 4. **Transformaciones de Matrices**
   - **Transposición de Matriz** (`transposeMatrix`)  
     _Intercambiar filas por columnas (matriz transpuesta)._
   - **Reflejo sobre Diagonal Secundaria** (`reflectOverDiagonal`)  
     _Reflejar una matriz sobre su diagonal secundaria (esquina superior derecha a inferior izquierda)._
   - **Intercalar Submatrices** (`interleaveMatrices`)  
     _Combinar dos submatrices alternando sus elementos._

#### 5. **Búsqueda y Selección**
   - **Valor Más Cercano** (`findClosest`)  
     _Encontrar el número más cercano a un objetivo en un array._
   - **Valores Cercanos (Binario)** (`findClosestValues`)  
     _Encontrar el mayor menor y menor mayor que un objetivo (usando búsqueda binaria)._
   - **Búsqueda Binaria** (`binarySearch`)  
     _Buscar un elemento en un array ordenado._

#### 6. **Problemas de Posicionamiento**
   - **Evaluación de Movimiento en Tablero** (`evaluateMove`)  
     _Verificar posiciones válidas en un tablero de ajedrez (adyacentes vacías)._
   - **Altitud Máxima en Grid** (`findPeakAltitude`)  
     _Encontrar el valor más alto en las celdas circundantes de una grid._
   - **Ruta de Máxima Altitud** (`pathTraverse`)  
     _Seguir la trayectoria de valores ascendentes en una grid._

#### 7. **Operaciones entre Arrays**
   - **Reemplazo Basado en Proximidad** (`basicReplace` / `optimizedReplace`)  
     _Construir un array `C` usando valores de `A` basados en la proximidad de `B`._
   - **Elementos Comunes** (`commonElementsShow` / `optimizedCommonElementsShow`)  
     _Encontrar intersección entre dos arrays (con y sin optimización)._

### Relaciones y Anidaciones
- **Recorridos en Matrices**:
  - Todos los algoritmos de recorrido (`columnTraverse`, `zigzagDiagonalTraversal`, etc.) comparten lógica de direccionalidad y manejo de bordes.
- **Búsqueda y Selección**:
  - `findClosest` y `findClosestValues` son variantes de búsqueda de proximidad.