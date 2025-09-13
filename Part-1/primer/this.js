// actually understanding the this keyword

// this keyword refers the current context.

// let user = {
//   username: "Abishai",
//   price: 999,

//   welcomeMessage() {
//     console.log(this);
//   },
// };

// user.welcomeMessage();
// user.username = "sam";
// user.welcomeMessage();

// console.log(this);

// name1 = "Abishai";

// function chai() {
//   console.log(this);
// }

// let chai = function () {
//   let name1 = "Abishai";
//   console.log(this);
// };

// let chai = () => {
//   let name1 = "Abishai";
//   console.log(this);
// };

// chai();
// class Student {
//   constructor(n, i) {
//     this.name = n;
//     this.id = i;
//   }

//   logThisKeyword() {
//     console.log(this);
//   }
// }

// console.log(student);

// student = new Student("Abishai", 101);

// student.logThisKeyword();
// student.name = "hitesh";
// student.logThisKeyword();

// student2 = new Student("zia", 102);
// console.log(student2);
// student2.logThisKeyword();

//=======================================================================================================

// variable that are defined while omitting 'let' or 'const' keyword are assigned to global object
// name1 = "Abishai";

// // this keyword in standalone function refers to global object
// function showThis() {
//   console.log(this); // it will be global object in nodejs & window in browser
// }

// console.log("ACTUAL GLOBAL OBJECT: ");
// console.log(global); // LOGGING GLOBAL OBJECT

// console.log("\nthis keyword in standalone function: ");
// showThis();

// // this keyword in normal log statement refers {}
// console.log("\nthis keyword in normal log statement: ");

// // in nodejs at top level this keyword refers to module.exports which empty object by default = {};
// // this behaviour is specific to nodejs differs ton browser, in browser this will be window object
// console.log("In normal log: ", this);

// If we use strict mode, this will be undefined

// console.log("\nthis keyword in strict mode in standalone function: \n");

// "use strict";
// function showThis() {
//   console.log(this);
// }

// // output will be undefined in strict mode because strict mode does not allow to refer to the global object by default
// // showThis();

// // Explicitly set this keywords context in the specific function

// showThis.call(global); // output : global object

// // seting the custom object as this keywords context in the specific function
// let user = {
//   username: "Abishai",
//   price: 999,

//   welcomeMessage() {
//     console.log(this.name);
//   },
// };

// showThis.call(user);  // output : user object

// try to explicitly set this keywords context in the arrow functions

// let showThis = () => {
//   console.log(this);
// };

// showThis();

// showThis.call(global); // output : {}

// hence proven that the this keyword does not works in arrow functions

// function testing() {
//     return () =>
//       console.log("Inherited value of 'this' from enclosing function: ", this);
//   }

//   let arrowTesting = testing();

// printing the inherited value of 'this' from enclosing function in arrow function
//   arrowTesting(); // output : global object

//   console.log(
//     "this keyword in arrow function that didnt enclosed in a function: "
//   );

//   let test2 = () => console.log(this);
//   test2();

// this value in standalone function is global object
// function chai() {
//   console.log("global: ", this); // global object
//   // inherited value of 'this' from enclosing function
//   return () => console.log("arrow: ", this);
// }

// let arrowChai = chai();

// arrowChai();

// Using Call Method to set the context of this keyword
// let hat = {
//   name: "hat",
//   priceIncTax: 100 * 1.2,
//   _price: 100,
//   inWhat: "hat object",

//   get price() {
//     return this._price;
//   },
//   set price(newPrice) {
//     this._price = newPrice;
//     this.priceIncTax = this._price * 1.2;
//   },

//   // method of hat obj
//   writeDetails() {
//     console.log(
//       //this keyword refers to the current context
//       `The name is ${this.name}: Price is ${this.price}, ${this.priceIncTax}`
//     );
//   },
// };

// function chai() {
//   console.log(this); // global object
// }

// console.log("\nPrinting default this value In StandAlone Function :\n");
// chai();

// console.log("\nUpdated this value :\n");
// chai.call(hat); // sets the value of 'this' keyword as hat object for this call

// function chai(message) {
//   console.log(message);
// };

// chai.call(hat, "hello");    // after setting this value we can pass args that function requires

// dime method :

// inWhat = "global object";

// function chai() {
//   console.log(this.inWhat);
// }

// console.log("before bind \n");
// // value of this in function depends upon how we envoked a function
// // & its a bits inconsistant
// chai.call(hat); // hat
// chai(); // global

// console.log("\nafter using bind \n");

// chai = chai.bind(hat); // fix the value of 'this' keywords to hat obj in function named chai

// from now this did not matters how we envoked a
// funcion the value of 'this' is going to be consistent e.g hat obj
// chai.call(hat);
// chai.call(global);
// chai();

// let me = {
//   name: "Abishai",
// };

// function testing() {
//   return () =>
//     console.log(
//       "Inherited value of 'this' from enclosing function: ",
//       this.name
//     );
// }

// let arrowTesting = testing.call(me);

// arrowTesting();

// console.log(
//   "this keyword in arrow function that didnt enclosed in a function: "
// );

// let test2 = () => console.log(this);

// test2();
