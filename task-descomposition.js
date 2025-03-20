/**
 * Ejercicios y algoritmos que he ido practicando en la web de Code Signal
 */


(() => {
  function analyzeLogs(logs) {
    let logList = logs.split(", ");

    let timeDict = {};  // Object to record the creation moment for each group in minutes
    let lifeDict = {};  // Object to record the lifetime for each group in minutes

    logList.forEach(log => {
      let parts = log.split(" ");
      let groupId = parseInt(parts[0]);
      let action = parts[1];
      let time = parts[2];

      // Parsing the time from HH:MM format
      let hour = parseInt(time.slice(0, 2));
      let minute = parseInt(time.slice(3, 5));
      let currentTime = hour * 60 + minute; // Time in minutes from the start of the day

      if (action === "create") {
        timeDict[groupId] = [hour, minute]; // If the group is created, log the creation time.
      } else {
        if (timeDict[groupId]) {
          // If the group is deleted, calculate its entire lifetime and remove it from the records.
          let creationTime = timeDict[groupId][0] * 60 + timeDict[groupId][1];
          let lifetime = currentTime - creationTime;
          if (lifeDict[groupId]) {
            lifeDict[groupId] += lifetime;
          } else {
            lifeDict[groupId] = lifetime;
          }
          delete timeDict[groupId];
        }
      }
    });

    // Find the longest lifetime
    let maxLife = Math.max(...Object.values(lifeDict));

    // Building the result list where each item is a string of "group ID lifetime" if it has the longest lifetime.
    let result = [];
    for (let groupId in lifeDict) {
      if (lifeDict[groupId] === maxLife) {
        let hours = Math.floor(lifeDict[groupId] / 60);
        let minutes = lifeDict[groupId] % 60;
        let timeString = ("0" + hours).slice(-2) + ":" + ("0" + minutes).slice(-2);
        result.push(groupId + " " + timeString);
      }
    }

    // Sorting the result in ascending order of the group IDs
    return result.sort((a, b) => a.split(" ")[0] - b.split(" ")[0]);
  }

  // Example usage:
  let logs = "1 create 09:00, 2 create 10:00, 1 delete 12:00, 3 create 13:00, 2 delete 15:00, 3 delete 16:00";
  let result = analyzeLogs(logs);
  result.forEach(entry => {
    console.log("Group " + entry.split(" ")[0] + " lifetime: " + entry.split(" ")[1]);
  });
  // Outputs:
  // Group 2 lifetime: 05:00
});


(() => {
  // Esta función tomará una cadena de registros como entrada y generará una lista de matrices, cada una representando el ID del estudiante, su puntuación, el número de intentos exitosos y el total de penalizaciones por fallas, en ese orden. Las matrices deben ordenarse en orden decreciente según la puntuación de sus respectivos estudiantes. Los estudiantes sin problemas resueltos no deben incluirse en la salida.
  function analyzeCompetition(logs) {
    const result = new Map()

    const logSplit = logs.split(', ')
    for (let log of logSplit) {
      const logDetail = log.split(' ')
      let id = parseInt(logDetail[0])
      let attemptSuccessful = logDetail[1] === 'solve'
      let score = attemptSuccessful ? parseInt(logDetail[2]) : 0


      if (result.has(id)) {
        result.set(id, [
          result.get(id)[0] + score,
          result.get(id)[1] + (attemptSuccessful ? 1 : 0),
          result.get(id)[2] + (attemptSuccessful ? 0 : 1)
        ])
      } else {
        result.set(id, [
          score,
          attemptSuccessful ? 1 : 0,
          attemptSuccessful ? 0 : 1
        ])
      }
    }

    return [...result.entries()]
      .filter(x => x[1][0] > 0)
      .map(x => [x[0], ...x[1]])
      .sort((a, b) => b[1] - a[1]);
  }

  // Example usage:
  let logs = "1 solve 50, 2 solve 60, 1 fail, 3 solve 40, 2 fail, 3 solve 70";

  // Expected output: [[3, 110, 2, 0], [2, 60, 1, 1], [1, 50, 1, 1]]
  console.log(analyzeCompetition(logs));
});



(() => {
  // Cada entrada de registro sigue este formato: <book_id> pedir prestado <time>, <book_id> devolver <time>, donde la hora está en formato HH:MM. Los registros se separan con ",". Su tarea consiste en crear una función JavaScript llamada solución que procese estos registros y genere una matriz de cadenas que representen el ID del libro y la duración total del préstamo.

  // Keep in mind:
  //  -> Calculate the total borrowed duration per book.
  //  -> If multiple books share the longest duration, list them in ascending order of their IDs.

  // For example, given logs like: 
  //    -> "1 borrow 09:00, 2 borrow 10:00, 1 return 12:00, 3 borrow 13:00, 2 return 15:00, 3 return 16:00",
  //  your function should return: ["2 05:00"].
  function getLongestUsageDuration(logs) {
    const result = new Map()
    const lifeMap = new Map()
    const logSplit = logs.split(', ')

    for (let log of logSplit) {
      let [id, state, time] = log.split(' ')
      id = parseInt(id)
      let hour = parseInt(time.slice(0, 2))
      let minute = parseInt(time.slice(3, 5))
      let currentime = hour * 60 + minute

      if (state === 'borrow') {
        result.set(id, [hour, minute])
      } else {
        let returnTime = result.get(id)[0] * 60 + result.get(id)[1]
        let lifeTime = currentime - returnTime
        lifeMap.set(id, (lifeMap.get(id) || 0) + lifeTime)

        result.delete(id)
      }
    }
    const higherTimeDuration = Math.max(...lifeMap.values())
    const convertToTimeStamp = minutes => {
      let hours = Math.floor(minutes / 60);
      minutes = minutes % 60;
      return `${hours}`.padStart(2, 0) + ':' + `${minutes}`.padStart(2, 0)
    }

    return [...lifeMap.entries()]
      .filter(x => x[1] === higherTimeDuration)
      .sort((a, b) => a[0] - b[0])
      .map(x => `${x[0]} ${convertToTimeStamp(x[1])}`);
  }

  // Example usage:
  console.log(getLongestUsageDuration("1 borrow 09:00, 2 borrow 10:00, 1 return 12:00, 3 borrow 13:00, 2 return 15:00, 3 return 16:00"));
  // Expected output: ["2 05:00"]
})