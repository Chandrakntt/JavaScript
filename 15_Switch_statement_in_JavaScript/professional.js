function getAgeCategory(age){
    if (age >= 10 && age <=18) return "School Student";
    if (age <= 25) return "College Student";
    if (age <= 45) return "Working Professional";
    if (age <= 60) return "Elder Person";
    if (age <= 80) return "Retired Pensioner";
    if (age <= 105) return "Very Old Person";
    return null;
}


const userName = "Chandu";
const userAge = Number(prompt("Enter Your age: "));


const category = getAgeCategory(userAge);

if(!category){
    console.log("Invalid Age");
}else{
    console.log(`${userName} is a ${category}`);
}
