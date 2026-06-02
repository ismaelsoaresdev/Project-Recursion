function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  let result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

function fibsRec(n) {
  console.log("This was printed recursively");

  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  let previousList = fibsRec(n - 1);

  let numbersToBePushed = previousList[previousList.length - 1] + previousList[previousList.length - 2];
  previousList.push(numbersToBePushed);
  
  return previousList;
}

console.log("--- Iterative Test (fibs) ---");
console.log(fibs(8)); 

console.log("\n--- Recursive Test (fibsRec) ---");
console