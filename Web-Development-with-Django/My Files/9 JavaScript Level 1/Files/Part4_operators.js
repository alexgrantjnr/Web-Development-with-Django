//booleans
true
false

////////////////////////////
// Comparison Operators ///
//////////////////////////

// Compare two items and return a boolean
// Pay special attention when we reach equality!


// Greater Than
var gr = 4 > 1;
var gr2 = 5 > 13;

// Less Than
var ls = 11 < 22;

// Greater than or equal to
var ge = 30 >= 30;

// Less than or equal to
var le = 1 <= 3;

// Equality
var eq = 2 == 2;
"username" == "username";

// Inequality
var ieq = 2 != 3;

// Hold on a second! What happens with this...
"2" == 2;

// Check equality of value and type
5 === 5;
5 === "5";

// Check for Inequality of value and type
5 !== "5";
5 !== 5;

// true and false.
true == 1;
true === 1;

false == 0;
false === 0;

//Behaviour for null, undefined, and NaN values!

null == undefined; // true

NaN == NaN; // false


//////////////////////////
// LOGICAL OPERATORS ////
////////////////////////

// Logical Operators allow us to combine multiple comparison Operators!

// Need both conditions to be true to return true
var log1 = 1 === 1 && 2 ===2;

// OR is written with ||
// Need only one condition to be true to return true
var log2 = 1 === 2 || 1 ===1;

// NOT is written with !
// Basically a way of checking the opposite of a condition
!(1===1);
// Can also stack these (not super common)
!!(1===1);

////////////////////////////////
/// OPTIONAL EXERCISES ////////
//////////////////////////////
// Here are a quick 5 exercise questions for you!
// Mentally evaluate the following expressions, then use the console to check!

var x = 1
var y = 2

// Exercise 1
"2" == y && x === 1;

// Exercise 2
x >= 0 || y === "2";

// Exercise 3
!(x !== 1) && y === (1+1);

// Exercise 4
y !== "2" && x < 10 ;

// Exercise 5
y !== x || y == "2" || x === 3;


console.log(gr);

console.log(gr2);

console.log(ls);

console.log(le);

console.log(eq);

console.log(ge);

console.log(ieq);

console.log(log1);

console.log(log2);