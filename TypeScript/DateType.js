"use strict";
var currentDate = new Date();
console.log(currentDate);

//if you want to print specific date we can add manually in date 
let newyear=new Date("2027-01-01");
console.log(newyear);
//there are so many getter methods available in date 
console.log(newyear.getDate());
console.log(newyear.getDay());
console.log(newyear.getHours);
console.log(newyear.getTime);
newyear.setDate(20);