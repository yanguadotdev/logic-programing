(() => {
  function parseString(inputString) {
    const result = {};

    let key = ""; // to store the current key
    let activeMap = result; // to dynamically switch between result and inner maps
    let stack = []; // stack to keep track of maps when nested
    let i = 0; // to iterate through the string

    while (i < inputString.length) {
      if (inputString[i] === '{') {
        // Entering a nested map
        stack.push(activeMap); // Save the current map
        activeMap = {}; // Create a new inner map
        stack[stack.length - 1][key] = activeMap; // Link it to the outer map
        i++; // Skip the '{'
      } else if (inputString[i] === '}') {
        // Exiting a nested map
        activeMap = stack.pop(); // Restore the previous map
        i++; // Skip the '}'
        if (i < inputString.length && inputString[i] === ',') {
          i++; // Skip the ',' after '}'
        }
      }

      else {
        // Parsing key-value pairs inside the active map (could be outer or inner)
        let equalPos = inputString.indexOf('=', i);
        let delimiter = inputString.indexOf(',', equalPos);
        let bracePos = inputString.indexOf('}', equalPos);

        // Determine the next delimiter that ends the current key-value pair
        let endPos = Math.min(delimiter === -1 ? Infinity : delimiter, bracePos === -1 ? Infinity : bracePos);

        key = inputString.substring(i, equalPos);
        let value = inputString.substring(equalPos + 1, endPos);

        if (value.includes("{")) {
          // Set up for nested map; skip processing value now
          i = equalPos + 1;
        } else {
          // Add key-value pair to the active map
          activeMap[key] = value;
          i = endPos !== Infinity ? endPos : inputString.length; // Move to the next starting index
          if (i < inputString.length && inputString[i] === ',') {
            i++; // Skip the comma
          }
        }
      }
    }

    return result;
  }


  function updateObject(obj, key, value) {
    if (obj.hasOwnProperty(key)) {
      obj[key] = value;
      return true;
    }

    for (let innerMap of Object.values(obj)) {
      if (typeof innerMap === 'object' && innerMap !== null) {
        if (updateObject(innerMap, key, value)) {
          return true;
        }
      }
    }

    return false;
  }


  function parseStringAndUpdateValue(inputString, updateKey, newValue) {
    // Parse the input string into a nested object
    let obj = parseString(inputString);
    // Update the specific key-value pair
    updateObject(obj, updateKey, newValue);
    return obj;
  }

  const input = "A1=B1,C1={D1=E1,F1=G1},I1=J1";
  const updateKey = "F1";
  const newValue = "NewValue";

  const updatedObject = parseStringAndUpdateValue(input, updateKey, newValue);
  console.log(updatedObject); // Output: { A1: 'B1', C1: { D1: 'E1', F1: 'NewValue' }, I1: 'J1' }
});



(() => {
  function customJSONParser(jsonString, updateValue) {
    jsonString = jsonString.trim().slice(1, -1); // Eliminar llaves externas y espacios innecesarios
    const result = {};

    let key = "";
    let activeMap = result;
    let stack = [];
    let i = 0;
    const lenString = jsonString.length;

    while (i < lenString) {
      if (jsonString[i] === '{') {
        // Crear un nuevo objeto y asignarlo al key actual en el mapa activo
        stack.push(activeMap);
        let newObject = {};
        activeMap[key] = newObject;
        activeMap = newObject;
        i++; // Avanzar después de '{'
      } else if (jsonString[i] === '}') {
        // Cerrar el objeto actual y regresar al anterior
        activeMap = stack.pop();
        i++; // Avanzar después de '}'
        if (i < lenString && jsonString[i] === ',') {
          i += 2; // Saltar la coma y el espacio
        }
      } else {
        // Extraer la clave
        let dotsPos = jsonString.indexOf(':', i);
        key = jsonString.substring(i + 1, dotsPos - 1).trim(); // Extraer clave sin comillas

        // Determinar el final del valor
        let delimiter = jsonString.indexOf(',', dotsPos);
        let bracePos = jsonString.indexOf('}', dotsPos);
        let endPos = Math.min(delimiter === -1 ? Infinity : delimiter, bracePos === -1 ? Infinity : bracePos);

        // Extraer el valor y verificar si es un objeto anidado
        let value = jsonString.substring(dotsPos + 2, endPos - 1).trim(); // Extraer valor sin comillas

        if (jsonString[dotsPos + 2] === '{') {
          // Si el valor es un objeto, solo avanzamos el índice sin asignar el valor
          i = dotsPos + 2;
        } else {
          // Asignar el nuevo valor en la clave actual
          activeMap[key] = key === 'key4' ? updateValue : value.replaceAll('"', '');
          i = endPos !== Infinity ? endPos : lenString;
          if (i < lenString && jsonString[i] === ',') {
            i += 2; // Saltar la coma y el espacio
          }
        }
      }
    }

    return result;
  }

  // 🔥 Ejemplo de prueba
  const jsonString = "{\"key1\": \"value1\", \"key2\": {\"key3\": \"value3\", \"key4\": \"value4\"}, \"key5\": \"value5\"}";
  const newValue = "newValue";

  const updatedObject = customJSONParser(jsonString, newValue);
  console.log(updatedObject);
});


(() => {
  function updatePreference(input, userIndex, prefKey, newValue) {
    let users = {};


    // Separar cada usuario basado en "UserX:"
    let userEntries = input.split(/User\d+:/).filter(entry => entry.trim() !== ""); // ["Age1=21;Location1=USA;Preferences1={Food1=Italian;Sport1=Fencing}", "Age2=30;Location2=Canada;Preferences2={Music2=Jazz;Color2=Blue}"]

    userEntries.forEach((userEntry, index) => {
      let userKey = `User${index + 1}`;
      users[userKey] = {};

      // Expresión regular para detectar atributos con objetos anidados
      let regex = /(\w+\d+)={(.*?)}/g; // "Preferences1={Food1=Italian;Sport1=Fencing}"
      let match;

      // Procesar objetos anidados (PreferencesX)
      while ((match = regex.exec(userEntry)) !== null) {
        let nestedKey = match[1]; // "Preferences1"
        let nestedContent = match[2]; // "Food1=Italian;Sport1=Fencing"

        let nestedObject = {};
        let nestedAttributes = nestedContent.split(";").filter(attr => attr.trim() !== "");

        nestedAttributes.forEach(nestedAttr => {
          let [nestedAttrKey, nestedAttrValue] = nestedAttr.split("="); // "Food1" y "Italian"
          nestedObject[nestedAttrKey.trim()] = nestedAttrValue.trim();
        });

        users[userKey][nestedKey] = nestedObject;

        // Eliminar el objeto anidado del string original para evitar conflictos en el próximo procesamiento
        userEntry = userEntry.replace(match[0], "");
      }

      // Procesar atributos simples (no anidados)
      let attributes = userEntry.split(";").filter(attr => attr.trim() !== "");
      attributes.forEach(attr => {
        let [key, value] = attr.split("=");

        if (key && value) {
          users[userKey][key.trim()] = value.trim();
        }
      });
    });

    // Modificar el valor de la preferencia específica del usuario seleccionado
    let targetUser = users[`User${userIndex}`];
    let preferencesKey = `Preferences${userIndex}`;

    if (targetUser && targetUser[preferencesKey] && targetUser[preferencesKey][prefKey] !== undefined) {
      targetUser[preferencesKey][prefKey] = newValue;
    }

    return users;
  }

  // 🔥 Ejemplo de prueba
  let input = "User1:Age1=21;Location1=USA;Preferences1={Food1=Italian;Sport1=Fencing};User2:Age2=30;Location2=Canada;Preferences2={Music2=Jazz;Color2=Blue}";
  let userIndex = 1;
  let prefKey = "Sport1";
  let newValue = "Hockey";

  let updatedPreferences = updatePreference(input, userIndex, prefKey, newValue);
  console.log(updatedPreferences);
})()