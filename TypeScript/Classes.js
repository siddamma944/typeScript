"use strict";
class passenger {
    firstName;
    lastName;
    ticketValid;
    constructor(firstName, lastName, ticketValid) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.ticketValid = ticketValid;
    }
}
var obj1 = new passenger("siddamma", "Pothuganti", true);
console.log(obj1.firstName + " " + obj1.lastName + obj1.ticketValid);
