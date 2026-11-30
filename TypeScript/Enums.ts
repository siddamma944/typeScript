enum Gender{
    MALE,
    FEMALE
}
console.log(Gender.MALE);
console.log(Gender.FEMALE);

enum WeekDays{
    SUNDAY,
    MONDAY,
    TUESDAY,
    SATURDAY=6
}
// enums by default stores based on index
console.log(WeekDays[0]);
console.log(WeekDays[6]);