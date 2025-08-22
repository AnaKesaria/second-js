// 1. მოსწავლეთა მასივის შექმნა
let students = [
  { name: "Ana", scores: [90, 85, 100] },
  { name: "Giorgi", scores: [70, 80, 75] },
  { name: "Nino", scores: [100, 95, 98] }
];

// 2. საშუალო ქულის გამოთვლა (ფუნქცია + for loop)
function getAverageScore(scores) {
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i]; // ვაჯამებთ ქულებს
  }
  return sum / scores.length; // საშუალო
}

// თითოეული მოსწავლისთვის საშუალოს დაბეჭდვა
console.log(">>> თითოეული მოსწავლის საშუალო ქულა:");
for (let i = 0; i < students.length; i++) {
  let avg = getAverageScore(students[i].scores);
  console.log(`${students[i].name}-ს საშუალო ქულა არის: ${avg.toFixed(2)}`);
}
//  toFixed chatgpt- მ მირჩია :)) 
// 3. საუკეთესო მოსწავლის პოვნა (ფუნქცია + while loop)
function getBestStudent(students) {
  let i = 0;
  let bestStudent = students[0]; // პირველზე ვიწყებთ
  let bestAverage = getAverageScore(students[0].scores);

  while (i < students.length) {
    let currentAvg = getAverageScore(students[i].scores);
    if (currentAvg > bestAverage) {
      bestAverage = currentAvg;
      bestStudent = students[i];
    }
    i++;
  }

  return { name: bestStudent.name, average: bestAverage };
}

let best = getBestStudent(students);
console.log("\n>>> საუკეთესო მოსწავლე:");
console.log(`საუკეთესო მოსწავლეა ${best.name} საშუალო ქულით ${best.average.toFixed(2)}`);
// Expected Output:
// საუკეთესო მოსწავლეა Nino საშუალო ქულით 97.67

// 4. ახალი მოსწავლის დამატება
function addStudent(name, scores) {
  students.push({ name: name, scores: scores });
}

// ვამატებთ ახალ მოსწავლეს
addStudent("Tamar", [60, 70, 65]);

// დამატებითი: ყველა მოსწავლის დაბეჭდვა
function printAllStudents() {
  console.log("\n>>> ყველა მოსწავლის ჩამონათვალი:");
  for (let i = 0; i < students.length; i++) {
    let avg = getAverageScore(students[i].scores);
    if (avg < 75) {
      console.log(`${students[i].name} - საშუალო ქულა: ${avg.toFixed(2)} -> მოსწავლეს სჭირდება მეტი შრომა`);
    } else {
      console.log(`${students[i].name} - საშუალო ქულა: ${avg.toFixed(2)}`);
    }
  }
}

// ფუნქციის გამოძახება
printAllStudents();
