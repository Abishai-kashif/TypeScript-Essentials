// let hatPrice = 100;
// console.log(`Hat price: ${hatPrice}`);

// let bootPrice = "100";
// console.log(`Boot price: ${bootPrice}`);

// hatPrice === bootPrice
//   ? console.log("Hats and boots are the same price")
//   : console.log("Hats and boots are not the same price");

// let total = hatPrice + bootPrice;
// console.log(`Total price: ${total}`);

// // Using 'nullish operator' :-

// // defination: It can only coerce undefined, null to false & not other falsy values
// // does: its take to operants one the val & if is null,undefined
// // second fallback val is going to work.

// let taxRate; // no tax rate has been defined // falsy

// console.log(`Tax rate: ${taxRate ?? 10}%`); // 10 truthy

// taxRate = 0; // zero-rated for tax  //  truthy

// console.log(`Tax rate: ${taxRate ?? 10}%`);

// //console.log(Number(true));

// // Working with functions:-
// function sumPrices(...numbers) {
//   return numbers.reduce((total, currVal) => {
//     return (total += Number.isNaN(Number(currVal)) ? 0 : Number(currVal));
//   }, 0);
// }

// let items = [100, "100", false, taxRate, 0, 200, true];

// console.log(sumPrices(...items));

// // console.log(Number(undefined));

// // WORKING WITH ARRAYS:-

// let names = ["hat", "boots", "gloves"];
// let prices = [];

// prices.push(100);
// prices.push("100");
// prices.push(50.25);

// console.log(`first item ${names[0]} : ${prices[0]}`);

// let totalPrice = sumPrices(...prices);
// console.log(`The price is ${totalPrice}`);

// numbers = [1, 4, 6, 8];
// //Array methods
// console.log(names.splice(0, 0 /*names.length*/)); // manupulate the og array
// console.log(numbers.every((item) => item % 2 == 0)); // method returns true if every element passes test
// console.log(numbers.some((item) => item === 7)); // method returns true if atleast one element passes test
// console.log(numbers.find((item) => item % 2 == 0)); // returns the first ele that passes the test
// console.log(numbers.findIndex((item) => item % 2 == 0)); // returns the index of first ele that passes the test

// // Spread operator
// // spread operator can also be used to expand the content of an array for easy concatenation.

// let combinedArray = [...prices, ...names];

// combinedArray.forEach((item) => {
//   console.log(`Combined Array item : ${item}`);
// });

// // Array Destructuring:-
// // we can extract(unpack) the selected elements from the array using array destructuring.
// let fruits = ["mango", "bannana", "orange"];

// let [one, two] = fruits;

// console.log(`One : ${one} ; Two : ${two}`);

// // in this example the first element from the fruits array assigned to variable one, & the second element
// // to the variable named two

// // Ignoring Elements When Destructuring an Array:-

// let [, , third] = fruits;

// console.log(`Third : ${third}`);
// // we can ignore elements by not specifying a name in the assignment.

// // Rest Expression in destructuring:-  (...)

// prices = [100, 200, 50.25];

// let [, ...highest] = prices.sort((a, b) => a - b);

// highest.forEach((price) => {
//   console.log(`High price : ${price}`);
// });

//  The first element is discarded and the rest of the elements are being assigned to a array variable named
// 'highest' then enumerating the highest array & loging the values.

// WORKING WITH OBJECTS:-

// using spread operator :
// additional properties to an object
// replace the properties of an object
// absorbing the properties of an object
// using rest operator :

// selected properties from an object by using rest expression in obj destructuring

// let hat = {
//   name: "hat",
//   price: 100,
// };

// let otherHat = { ...hat, color: "red" }; // additional properties
// console.log("additionalProperties : " + JSON.stringify(otherHat));

// let replacedHat = { ...hat, name: "replaced hat" }; // replace the properties
// console.log("replacedProperties : " + JSON.stringify(replacedHat));

// // Object Destructuring:-

// // Using rest expresssion(rest operator)
// // Extracting price property from an object & assigning rest of the properties
// //  to someProperties object.
// let { price, ...someProperties } = hat; // absorbing the properties of hat object

// console.log("someProperties : " + JSON.stringify(someProperties));

// Getters & Setters:-

// let hat = {
//   name: "hat",
//   priceIncTax: 100 * 1.2,
//   _price: 100 /* placing underscore before the property name denotes that  the
//                  property is private*/,

//   // Defining getters & setters

//   // getter to return the price property
//   get price() {
//     return this._price;
//   },

//   // setter to set the price property & automatically update the priceIncTax
//   set price(newPrice) {
//     this._price = newPrice;
//     this.priceIncTax = this._price * 1.2;
//   },
// };

// although it doesn't prevent accessing the property from outside the object
// because JS does not have any support for private properties in objects.
// But this naming convention is atleast makesure that the is not for public use.
// console.log(hat._price);
// hat._price = 200;
// console.log(hat._price);

// JS take getters & setter as property

// These getters & setters are automatically invoked when we try to get the
// property & when we try to set the property.

// console.log(`Price : ${hat.price} : including tax : ${hat.priceIncTax}`); // here getter is automatically invoked coz we are trying to get the property

// hat.price = 200; // here setter is automatically invoked coz we are trying to set the property

// console.log(
//   `Updated Price : ${hat.price} : including tax : ${hat.priceIncTax}`
// ); // getting the updated price

// let user = {
//   userName: "John",
//   _userPassword: "1453",

//   get userPassword() {
//     return this._userPassword;
//   },

//   set userPassword(newPassword) {
//     this._userPassword = newPassword;
//   },

// };

// console.log("User Password : " + user.userPassword); // invoking getter
// user.userPassword = "12345"; // Invoking setter
// console.log("Updated User Password : " + user.userPassword);

// Defining methods :
// let hat = {
//   name: "hat",
//   priceIncTax: 100 * 1.2,
//   _price: 100,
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
//                 //this keyword refers to the current context
//       `The name is ${this.name}: Price is ${this.price}, ${this.priceIncTax}`
//     );
//   },
// };

// In this method the the current context of 'this' keyword is hat object
// hat.writeDetails();
// hat.price = 120;
// hat.writeDetails();

// UNDERSTANDING THIS KEYWORD :-

// In other languages the this keyword refers to the current instance created from the class
// In JS the 'this' keyword often appears.
//       * apears in a methods
//       * apears in a standalone function
//       * apears in an object
//       * apears in arrow function returned by the method,which provides 'this' keyword

// converting the hat object methodto an arrow syntax to demonstrate the problem

// let hat = {
//   name: "hat",
//   priceIncTax: 100 * 1.2,
//   _price: 100,
//   get price() {
//     return this._price;
//   },
//   set price(newPrice) {
//     this._price = newPrice;
//     this.priceIncTax = this._price * 1.2;
//   },

//   // method of hat obj into an arrow syntax
//   writeDetails: () =>
//     console.log(`${this.name}, ${this.price}, ${this.priceIncTax}`),
// };

// hat.writeDetails();

// Understanding this keyword in standalone function

// function writeMessage(message) {
//   console.log(`${this.greeting}, ${message}`);
// }

// writeMessage("It is sunny today");
// writeMessage.call(global, "It is sunny today");

// Understanding this keyword in methods

// let myObject = {
//   greeting: "Hi, there",

//   writeMessage(message) {
//     console.log(`${this.greeting}, ${message}`);
//   },
// };

// myObject.writeMessage = myObject.writeMessage.bind(myObject);

// greeting = "Hello";

// myObject.writeMessage("It is sunny today");
// // myObject.writeMessage.call(myObject, "It is sunny today");

// let myFunction = myObject.writeMessage;
// myFunction("It is sunny today");

// Understanding this keyword in arrow functions

// let myObject = {
//   greeting: "Hi, there",

//   getWriter() {
//     return (message) => console.log(`${this.greeting}, ${message}`);
//   },
// };

// greeting = "Hello";

// // let writer = myObject.getWriter();
// // writer("It is rainy today");
// myObject.getWriter()("It is rainy today");

// let standalone = myObject.getWriter;
// let writer2 = standalone();
// writer2("It is sunny today");

// Returning to the original problem

// let hat = {
//   name: "hat",
//   priceIncTax: 100 * 1.2,
//   _price: 100,
//   get price() {
//     return this._price;
//   },
//   set price(newPrice) {
//     this._price = newPrice;
//     this.priceIncTax = this._price * 1.2;
//   },

//   writeDetails: () =>
//     console.log(`${this.name}, ${this.price}, ${this.priceIncTax}`),
// };

let hat = {
  name: "hat",
  priceIncTax: 100 * 1.2,
  _price: 100,
  get price() {
    return this._price;
  },
  set price(newPrice) {
    this._price = newPrice;
    this.priceIncTax = this._price * 1.2;
  },

  // method of hat obj into an arrow syntax
  writeDetails() {
    console.log(`${this.name}, ${this.price}, ${this.priceIncTax}`);
  },
};

hat.writeDetails = hat.writeDetails.bind(hat);
hat.writeDetails("It is sunny today");
hat.price = 120;
let standalone = hat.writeDetails;
standalone("It is sunny today");
