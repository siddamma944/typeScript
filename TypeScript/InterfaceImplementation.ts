interface Bird{
    birdColor:string;
    isFly:boolean;
    isEat:boolean;
    display():void;

}
class Peagion implements Bird{
    birdColor: string;
    isFly: boolean;
    isEat: boolean;
    constructor(birdColor:string, isFly:boolean, isEat:boolean){
        this.birdColor=birdColor;
        this.isFly=isFly;
        this.isEat=isEat;
    }
    display(): void {
        
        console.log(this.birdColor+ " "+ this.isFly+ " "+this.isEat);
    }


}
var bird1=new Peagion("grey", true,true);