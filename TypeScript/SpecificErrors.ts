//Error is class, all in built type errors are extends Error class
//there 4 in built error type 
// 1.rangeError 2.TypeError 
function RandomGenerator(){
    //we will get random number range between 0 to 1
    var randomNumber=Math.random();
    if(randomNumber>0.5){
        throw new TypeError("type error")
    }else{
        throw new RangeError("Random range error");
    }
}
try{
console.log(RandomGenerator());
}
//here in the catch block the error is very generic so we will add consition for specific errros
 catch(error){
    if(error instanceof TypeError){
        console.log("this is type error ", error.message);

    }
    else  if(error instanceof RangeError){
        console.log("This is Random Range error , ", error.message);
    }

 }
 