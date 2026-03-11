//Method 1 - using the traditional variable method
const myName = "OLATUNDE Emmanuel Abiodun";
const age = 38;
let fav_Prog = "JavaScript";

console.log("My name is " + myName);
console.log("I am " + age + "yrs old");
console.log("My favourite programming language is " + fav_Prog);

//Method 2 - Using object declaration
const user1 = {
    fullName: 'OLATUNDE Emmanuel Abiodun',
    age: 38,
    fav_Prog: 'JavaScript'
};
console.log("---------------------------------------");

console.log(user1.fullName);
console.log(user1.age);
console.log(user1.fav_Prog);