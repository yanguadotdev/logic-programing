### Índice de Algoritmos de Parseo y Modificación de Datos

#### 1. **Parser de String Personalizado** (`parseStringAndUpdateValue`)  
**¿Qué hace?**  
Convierte un string con formato especial (ej: `"A1=B1,C1={D1=E1}"`) en un objeto anidado y actualiza un valor específico.  
**¿Cómo funciona??**  
- **Paso 1:** *Parseo del String*:  
  - Detecta claves y valores.  
  - Usa `{` y `}` para crear objetos anidados (como cajas dentro de cajas).  
  - Emplea un **stack** (pila) para rastrear el nivel de anidación actual.  
- **Paso 2:** *Actualización*:  
  - Busca recursivamente la clave a modificar en todos los niveles del objeto.  
**Ejemplo**:  
Entrada: `"A1=B1,C1={D1=E1,F1=G1}"` → Objeto:  
```javascript
{ A1: "B1", C1: { D1: "E1", F1: "G1" } }
```  
Actualizando `F1` → `{ ..., F1: "NewValue" }`.

---

#### 2. **Parser de JSON Simplificado** (`customJSONParser`)  
**¿Qué hace?**  
Interpreta un string tipo JSON (con comillas y llaves) y modifica un valor específico (ej: `key4`).  
**¿Cómo funciona?**  
- **Estructura**:  
  - Elimina llaves externas y espacios.  
  - Usa `:` para separar claves/valores y `{}` para objetos anidados.  
- **Claves/Valores**:  
  - Extrae claves/valores ignorando comillas (ej: `"key1": "value1"` → `key1: value1`).  
  - Si el valor es un objeto (`{...}`), crea un nuevo nivel de anidación.  
- **Actualización**:  
  - Modifica directamente `key4` con el nuevo valor.  
**Ejemplo**:  
Entrada: `{"key2": {"key4": "value4"}}` → Objeto: `{ key2: { key4: "newValue" } }`.

---

#### 3. **Actualizador de Preferencias de Usuario** (`updatePreference`)  
**¿Qué hace?**  
Procesa un string con datos de usuarios (ej: `User1:Age=21;Preferences={...}`) y actualiza una preferencia específica.  
**¿Cómo funciona?**  
- **Paso 1:** *División de Usuarios*:  
  - Separa el string por `UserX:` para obtener los datos de cada usuario.  
- **Paso 2:** *Parseo de Atributos*:  
  - Detecta objetos anidados con `{}` (ej: preferencias) usando **regex**.  
  - Convierte cada atributo (ej: `Food1=Italian`) en clave-valor.  
- **Paso 3:** *Actualización*:  
  - Modifica la preferencia del usuario indicado (ej: cambiar `Sport1=Fencing` → `Hockey`).  
**Ejemplo**:  
Entrada: `User1:Preferences1={Sport1=Fencing}` → Modificar `Sport1` → `Preferences1: { Sport1: "Hockey" }`.

---

### Comparación Rápida
| Algoritmo                    | Tipo de Input                 | Objetivo Principal          | Técnica Clave               |
|------------------------------|-------------------------------|-----------------------------|-----------------------------|
| **Parser Personalizado**     | String plano (`A1=B1,{}`)     | Convertir a objeto + update | Stack para anidación        |
| **Parser JSON Simplificado** | String tipo JSON (`{"key":}`) | Parseo ligero + update      | Manejo de `{ }` y `" "`     |
| **Actualizador de Prefs**    | String estructurado (`UserX:`)| Modificar preferencias      | Regex + split por atributos |

**Casos de Uso:**  
- **Parser Personalizado**: Ideal para formatos simples tipo *key=value* con anidación.  
- **Parser JSON**: Útil para manipular JSON sin usar `JSON.parse` (ej: modificaciones rápidas).  
- **Actualizador de Prefs**: Procesar datos de usuarios en sistemas heredados o formatos no estándar.