"use strict";
var map1 = new Map([["siddamma1", 1], ["siddamma2", 2], ["siddamma3", 3]]);
console.log(map1.get("siddamma3"));
map1.set("siddamma4", 4);
console.log(map1.size);
console.log(map1.has("siddamma4"));
//map1.clear()
console.log(map1);
console.log(map1.keys);
console.log(map1.values);
console.log(map1.entries);
//set
let set2 = new Set();
set2.add("java");
set2.add("Spring Boot");
set2.add("MicroServics");
console.log(set2.values);
console.log(set2.size);
