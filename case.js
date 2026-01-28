// toLowerCase()
let name1 = "cHeMiStry";
let lowerName = name1.toLowerCase();
console.log(lowerName);

//toUpperCase()
let city = "dhaka";
let upperCity = city.toLocaleUpperCase();
console.log(upperCity);

//trim()
let input = "   Programming Hero    ";
console.log("Here Programming Hero:", input.length);

let cleanInput = input.trim();
console.log("Now Programming Hero:", cleanInput.length);

//comparison
const subject = "Chemistry";
const book = "chemistry";
if (subject.toLocaleLowerCase() === book.toLocaleLowerCase()) {
  console.log("excellent subject");
} else {
  console.log("I don't know");
}

// but comparison korle trim kore neya better & sob lower case a niye neya best

let savedPass = "StrongPass123";
let userTyped = "  strongpass123  ";
if (savedPass.trim().toLowerCase() === userTyped.trim().toLowerCase()) {
  console.log("password correct");
} else {
  console.log("incorrect password");
}
