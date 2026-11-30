"use strict";
function hello(name) {
    return "hello " + name;
}
var result = hello("siddamma");
console.log(result);
//Optional  parameters
function displayContenet(name, age, salary) {
    console.log(name);
    console.log(age);
    if (salary != undefined) {
        console.log(salary);
    }
}
displayContenet("siddamma", 26);

//how we can use function in function 


