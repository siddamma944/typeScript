class Engineer{
    public firstname!:string;
    public lastname!:string;
    public designation!:string;
    public print():void{
        console.log("Employee details");

    }

}
class SoftwareEngineer extends Engineer{
    constructor(firstname:string, lastname:string, designation:string){
        super();
        this.firstname=firstname;
        this.lastname=lastname;
        this.designation=designation;
    }
    public print(): void {
        super.print();
        console.log(`${this.firstname}, ${this.lastname}, ${this.designation}`);
    }
}
class TeamLead extends Engineer{
    constructor(firstname:string, lastname:string, designation:string){
        super();
        this.firstname=firstname;
        this.lastname=lastname;
        this.designation=designation;
    }
    public print(): void {
        super.print();
        console.log(`${this.firstname}, ${this.lastname}, ${this.designation}`);
    }
}
class ArchitectEngineer extends Engineer{
    constructor(firstname:string, lastname:string, designation:string){
        super();
        this.firstname=firstname;
        this.lastname=lastname;
        this.designation=designation;
    }
    public print(): void {
        super.print();
        console.log(`${this.firstname}, ${this.lastname}, ${this.designation}`);
    }
}

var engineers:Engineer[]=new Array(new SoftwareEngineer("siddamma1", "pothuganti","Software Engineer"),
    new TeamLead("siddamma2","pulluru","Lead"), new ArchitectEngineer("siddamma3","pulluru","Architect")
);
for(let engineer of engineers){
    console.log(engineer);
}