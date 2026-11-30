interface Carexterior{
    color:String;
    numberDoors:number;


}
interface Carinterior{
    seats:number,
    isAutoDrive:boolean;

}
interface Car extends Carexterior, Carinterior{
    make:String;
    model:String;
    year:number;
}
//create object of Car

var obj:Car={
       make:"make1",
    model:"Model",
    year:2026,
    color:"blue",
    numberDoors:4,
     seats:4,
    isAutoDrive:true

}