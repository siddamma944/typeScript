var map1=new Map([["siddamma1", 1], ["siddamma2", 2], ["siddamma3", 3]]);
console.log(map1.get("siddamma3"));
map1.set("siddamma4",4);
console.log(map1.size);
console.log(map1.has("siddamma4"));
//map1.clear()
console.log(map1);
//typescript don't have iterator method directly so we Array.from to iterate the elements in map
// console.log(map1.keys);
for(let key of Array.from(map1.keys())){
    console.log(key);
    
}
// console.log(map1.values);
for(let values of Array.from(map1.values())){
    console.log(values);
}

console.log(map1.entries);


//set
let set2=new Set();
set2.add("java");
set2.add("Spring Boot");
set2.add("MicroServics");
// set also don't have iterator directly so we use forEach method to iterate the elements in set
// console.log(set2.values);
set2.forEach(function(course){
    console.log(course);
}
);
console.log(set2.size);


