let mobilenumber:String="1234567899";

let pattern=/[0-9]{10}/;
if(mobilenumber.match(pattern)){
    console.log("mobille number is valid");
}
else{
    console.log("mobile number is invalid");
}