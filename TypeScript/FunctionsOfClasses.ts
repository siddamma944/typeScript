class Employee{
    firstName:string;
    lastName:string;
    salary:number;
    constructor(firstname:string,lastname:string, salary:number){
        this.firstName=firstname;
        this.lastName=lastname;
        this.salary=salary;
    }

     detailsOfEmployee(){
        console.log(this.firstName, this.lastName,this.salary);

        
        
    }
}
var emp1=new Employee("siddamma","pothuganti", 23000000);
for(let i in emp1){
    if(emp1[i as keyof Employee] instanceof Function){
        continue;
    }
    else{
    console.log(i);
    }
}
emp1.detailsOfEmployee();
var emp2=new Employee("Keshav", "p",24000000);
emp2.detailsOfEmployee();