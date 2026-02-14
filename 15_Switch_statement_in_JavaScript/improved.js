// Invalid Input Validation

const userName = "Chandu";
const userAge = Number(prompt("Enter Your Age: "));

if (isNaN(userAge) || userAge <= 0) {
    console.log("Please enter a valid positive age.");
} 
else if (userAge >= 10 && userAge <= 18) {
    console.log(`${userName} is a School Student`);
} 
else if (userAge <= 25) {
    console.log(`${userName} is a College Student`);
} 
else if (userAge <= 45) {
    console.log(`${userName} is a Working Professional`);
} 
else if (userAge <= 60) {
    console.log(`${userName} is an Elder person`);
} 
else if (userAge <= 80) {
    console.log(`${userName} is a Retired Pensioner`);
} 
else if (userAge < 105) {
    console.log(`${userName} is a Very Old Person`);
} 
else {
    console.log("Invalid Age");
}
