function divide(num1:number, num2:number):number{
    if(num2==0){
        throw new Error("give valid number");
    }
    return num1/num2;

}
try{
console.log(divide(10,0));
}
catch(error){
    console.log("number can't divide by zero");
}
finally{
    console.log("i will always excutes, so use me for resource closing");
}
