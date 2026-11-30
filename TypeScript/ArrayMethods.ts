var levels:number[]=[1,2,3,4,5,6];
console.log(levels.toString());
console.log(levels.join('+'));
console.log(levels.splice(4));// used to add, remove, or replace elements in an array. It modifies the original array.
console.log(levels.push(13,3,4,2));
console.log(levels.pop());//remove last element

//Remove Elements
let numbers: number[] = [10, 20, 30, 40, 50];

numbers.splice(2, 2);

console.log(numbers);
//2. Add Elements
let numbers2: number[] = [10, 20, 50];

numbers.splice(2, 0, 30, 40);

console.log(numbers2);
// 3. Replace Elements
let fruits: string[] = ["Apple", "Banana", "Orange"];

fruits.splice(1, 1, "Mango");

console.log(fruits);
