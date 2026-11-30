function hello(name:String):String{
    return "hello "+name;
}
var result=hello("siddamma");
console.log(result);

//Optional  parameters

function displayContenet(name:String , age:number, salary?:number){
    console.log(name);
    console.log(age);
    if(salary!=undefined){
        console.log(salary);
    }
}
displayContenet("siddamma",26);
function cal(fun:any): void{
    console.log(fun(10,20))

}
function add(num1:number, num2:number): number{
    return num1+num2;
}
cal(add);

//return function un function
function calculator():any{
    function multiply(num1:number, num2:number): number{
        return num1*num2;
    }
}
var mulResult=calculator();
var finalResult=mulResult(2,4);
console.log(finalResult);

//ananymous function

var firstname=function (name:String):any{
    return name;
}
console.log(firstname("siddamma"));