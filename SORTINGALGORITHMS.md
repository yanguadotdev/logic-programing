### Índice de Algoritmos de Ordenamiento

#### 1. **Bubble Sort** (`Bubblesort`)
**¿Qué hace?**  
Ordena una lista comparando pares de elementos adyacentes y los intercambia si están en orden incorrecto.  
**¿Cómo funciona?**  
- Recorre la lista múltiples veces.
- En cada pasada, "empuja" el elemento más grande hacia el final (como una burbuja subiendo).
- Repite hasta que no haya más intercambios.  
**Complejidad**: O(n²) en el peor caso.  
**Ejemplo visual**:  
`[5, 3, 8, 4, 2] → [3, 5, 4, 2, 8] → [3, 4, 2, 5, 8] → [2, 3, 4, 5, 8]`

---

#### 2. **Selection Sort** (`selectionSort`)
**¿Qué hace?**  
Ordena seleccionando el elemento más pequeño en cada iteración y colocándolo en su posición correcta.  
**¿Cómo funciona?**  
- Divide la lista en una parte ordenada (izquierda) y otra desordenada (derecha).
- En cada iteración, busca el mínimo en la parte desordenada.
- Lo intercambia con el primer elemento de la parte desordenada.  
**Complejidad**: O(n²) siempre.  
**Ejemplo visual**:  
`[5, 3, 8, 4, 2] → [2, | 3, 8, 4, 5] → [2, 3, | 8, 4, 5] → ... → Ordenado`

---

#### 3. **QuickSort** (`quickSort`)
**¿Qué hace?**  
Ordena dividiendo la lista en sublistas alrededor de un "pivote" y combinándolas recursivamente.  
**¿Cómo funciona?**  
1. **Paso clave**: Selecciona un pivote (ej: elemento central).
2. **Partición**: Divide la lista en tres partes:
   - Elementos menores al pivote.
   - Elementos iguales al pivote.
   - Elementos mayores al pivote.
3. **Recursión**: Aplica QuickSort a las sublistas menores y mayores.
4. **Combinación**: Une las partes ordenadas.  
**Complejidad**: O(n log n) en promedio, O(n²) en peor caso.  
**Ejemplo visual**:  
`[5, 3, 8, 4, 2] → (Pivote:4) → [3,2] + [4] + [5,8] → Ordena [3,2] y [5,8] → Combinado: [2,3,4,5,8]`

---

### Comparación Rápida
| Algoritmo         | Mecanismo Principal                    | Mejor Caso | Peor Caso | Uso Típico                |
|-------------------|----------------------------------------|------------|-----------|---------------------------|
| **Bubble Sort**   | Intercambia elementos adyacentes       | O(n)       | O(n²)     | Pequeños datasets         |
| **Selection Sort**| Selecciona el mínimo en cada iteración | O(n²)      | O(n²)     | Pequeños datasets         |
| **QuickSort**     | Divide y vencerás con pivote           | O(n log n) | O(n²)     | Grandes datasets (rápido) |

**¿Por qué elegir uno u otro?**  
- **Bubble/Selection**: Solo para listas pequeñas o didáctica (simples de entender).  
- **QuickSort**: Ideal para listas grandes por su eficiencia promedio (usado en librerías estándar).