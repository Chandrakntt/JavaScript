const dayNumber = 5;

switch (dayNumber){
    case 0:
        console.log("It is Sunday Today");
        break
    case 1:
        console.log("It's Monday Today");
        break
    case 2:
        console.log("It is Tuesday Today");
        break
    case 3:
        console.log("It is Wednesday Today");
        break
    case 4:
        console.log("It is Thursday Today");
        break
    case 5:
        console.log("It is Friday Today");
        break
    case 6:
        console.log("It is Saturday Today");
    default:
        console.log("Enter a Valid Number");
}   


const userName = "Chandu";
const userAge = +prompt("Enter Your Age: ");

switch(true){
    case (userAge >= 10 && userAge <= 18):
        console.log(`${userName} is a School Student`);
        break
    case (userAge > 18 && userAge <= 25):
        console.log(`${userName} is a College Student`);
        break
    case (userAge > 25 && userAge <= 45):
        console.log(`${userName} is a Working Professional`);
        break
    case (userAge > 45 && userAge <= 60):
        console.log(`${userName} is an Elder man`);
        break
    case (userAge > 60 && userAge <= 80):
        console.log(`${userName} is a Retired Pensioner`);
        break
    case (userAge > 80 && userAge < 105):
        console.log(`${userName} is a Very Old Man`);
        break
    default:
        console.log("Invalid Age");
}