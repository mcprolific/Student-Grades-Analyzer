// Store grades
let grades = ["40", "50", "60", "70", "80", "90"];

// To calculate the average grade
console.log("Calculating average score");
function getAverage(grades) {
  let total = 0;
  for (let grade of grades) {
    console.log("Adding grade:", grade);
    total += Number(grade);
  }
  let average = total / grades.length;
  console.log(`Total: ${total}, Average: ${average.toFixed(1)}`);

  return average;
}

// To find the highest grade
function getHighest(grades) {
  let highest = Math.max(...grades);
  console.log(highest);
  return highest;
}
// To find the lowest grade
function getLowest(grades) {
  let lowest = Math.min(...grades);
  console.log(lowest);
  return lowest;
}

// To calculate pass rate
function getPassRate(grades) {
  let count = 0;
  for (let grade of grades) {
    if (grade > 50) {
      count++;
    }
    let countRate = (count / grades.length) * 100;
    return countRate.toFixed(1) + "%";
  }
}

console.log("Average grade:", getAverage(grades));
console.log("Highest grade:", getHighest(grades));
console.log("Lowest grade:", getLowest(grades));
console.log("Pass rate grade:", getPassRate(grades));

