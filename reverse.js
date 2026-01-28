//Spread Operator
const sentence = "I am learning Web Dev.";
const reverse = [...sentence].reverse().join("");
console.log("Spread Operator:", reverse);

//for-of loop use
const sentence2 = "I am learning Web Dev.";
let reverse2 = "";
for (const letter of sentence2) {
  reverse2 = letter + reverse2;
}
console.log("for-of loop:" + " " + reverse2);

//for loop
const sentence3 = "I am learning Web Dev.";
let reverse3 = "";
for (let i = 0; i < sentence3.length; i++) {
  let letter = sentence3[i];
  reverse3 = letter + reverse3;
}
console.log("only For loop:", reverse3);

//split
const sentence4 = "I am learning Web Dev.";
let reverse4 = sentence4.split("").reverse().join("");
console.log(reverse4);
