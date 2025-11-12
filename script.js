// Closure
// A closure is a combination of function.
// Closure Gives you access to an outer function scope from an inner function.
function outer() {
    var name = "Faisal-Akram";

    function inner() {
        console.log(name);   //access outer function value
    }
    inner()
}
outer()  // Faisal-Akram (This is Closure)
// ________________________________________________________________
// Prototype & Prototype Inheritence
 const obj1 = {
    name: 'Faisal',
    lastName: 'Akram'
 }

 console.log(obj1) // Faisal
 const obj2 = Object.create(obj1); // This is prototype we pass obj 2 prototype obj1
// //  {
// //     __proto__: obj1
// //  } 
 console.log(obj2.name) //output Faisal "Isko hum kistarah access kar rahay hay.
//Is k flow ko samajnay k liye hum prototype parhay gain"
obj2.__proto__.fname = "hack",
console.log(obj1.fname) // hack 

//Another Example
let fname = "Faisal-Akram";
//we have pass simple string to fname but we have show
//fname.at, fname.charAt, fname.charCodeAt fname.codePointAt
// Because the fname.__proto__ is String
console.log(fname.__proto__)
console.log(fname.at(2)) // output is "i" the i index is 2
// So this is prototye & Inheritence




