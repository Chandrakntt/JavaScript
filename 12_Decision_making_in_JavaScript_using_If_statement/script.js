const userName = prompt("Please Enter Your Name: ");
const userAge = +prompt("Please Enter Your Age: ");

console.log(`Name: ${userName}`);
console.log(`Age: ${userAge}`);

if(userAge >= 18 && userAge <= 24){
    console.log("User is a College Student.");
}else{
    console.log("User is a Working Professional.");
}


console.log(typeof (userAge));

// if(userAge >= 25 && userAge <= 45){
//     console.log("User is a Married Guy.");
// }else{
//     console.log("User is a Working Professional.");
// }


// if(false){
//     console.log("True");
// }else{
//     console.log("False");
// }

