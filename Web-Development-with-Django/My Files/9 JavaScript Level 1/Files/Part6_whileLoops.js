var x = 0;

while (x < 5){
    console.log("X is curnently: " +x)

    if(x = 3){
        console.log("x is equal to 3")
        break;
    }
    console.log("X is still less than 5 adding one to X")

    x = x+1;
}

var even = 1;

//Printing out even numbers
while(even < 11){
    if (even % 2 === 0){
        console.log(even)
    }
    even = even + 1;
}