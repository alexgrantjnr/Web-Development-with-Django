var FullName = null;
var AnswerAge = null;
var AnswerHeight = null;
var AnswerPetName = null;

var Fname = prompt("Please entre First Name");
var Lname = prompt("Please entre Last Name");
var age =  prompt("Please enter your age");
var height = prompt("Please enter yor height in cm");
var petName = prompt("Please entre your pets name");

array = []; 

if (Fname[0] === Lname[0]) {
    FullName = true;
    array = Fname;
    array = Lname;

} else {
    FullName = false;
}

console.log(FullName)

if (age > 20 && age < 30 ) {
    AnswerAge = true;
    array = age;
} else {
    AnswerAge = false;
    
}

console.log(AnswerAge)

if (height >= 170) {
    AnswerHeight = true;
    array = height;
} else {
    AnswerHeight = false;
}

console.log(AnswerHeight)

if (petName[petName.length -1]  === "y") {
    AnswerPetName = true;
    array = petName;
} else {
    AnswerPetName = false;
}

console.log(AnswerPetName)

if (FullName && AnswerAge && AnswerHeight && AnswerPetName) {
    console.log("We have connected reach out")
} else {
    console.log("Sorry you are not the candidate")
}

