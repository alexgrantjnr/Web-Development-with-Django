var hot = false;
var temp = 25;

var ham = 10;
var cheese = 10;


if (temp > 80) {
    console.log("Hot outside!");
    
} else if (temp <= 80 && temp >= 50){
     console.log("Averaage temp outside");
}else if (temp <= 50 && temp >= 30){
     console.log("Is is cold");
}else {
    console.log("Very cold")
}

if (ham >= 10 && cheese >= 10) {
    report = "Ham and Cheese was sold"
}else if (ham === 0 && cheese === 0) {
report = "Nothing sold!"
}else{
    report = "We had some sales"
}

console.log(report)