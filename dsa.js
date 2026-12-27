let a = 5;
a = 10; 
console.log(a);
// --

console.log(typeof "hello", typeof 2, typeof true, typeof underfined, typeof null, typeof [] );
// --

let x;
console.log(x);
//--

// obj
const user = {name: "Dan"};
user.name = "Changed";
console.log(user.name);

// Topic 2: operators and coercion
console.log(1 + 2 + "3"); //3
console.log(1 + 2 * "3"); //7
console.log("5" - 2); //3
console.log("5" + 2); //7
console.log(true + 1); //2
console.log(10 % 3); //1
console.log(2 ** 3); //??
console.log(5 == "5", 5 === "5"); //true / false
console.log(0 == false, 0 === false); //true / false
console.log(Boolean(0), Boolean(""), Boolean("0"), Boolean([]));
