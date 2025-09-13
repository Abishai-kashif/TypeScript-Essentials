// import { City } from "./city.js";
// import { Product } from "./product.js";

// let city = new City("London", 8_982_000);
// let product = new Product("Kayak", 275);

// console.log(city.getSummary());
// console.log(product.getDetails());

// Understanding Decorators :-

// there are many different typs of the decorators.They work largely the same way, but each type
// of the decorator is resposible for transforming different aspect of the class.Each Type of the
// Decorator transforms different part of the class.

// * Class Decorators: transforms the entire class
// * Method Decorators: transforms the method
// * Field Decorators: transforms the class field
// * Accessors Decorators: transforms the accessors or auto-accessors.

// Decorators get their name from they are applied because they are used to decorate class feature
// otherwise modifing them.

import { City } from "./city.js";
import { Product } from "./product.js";
import { isSerializable } from "./classDecorator.js";
import { writeTimes } from "./methodDecorator.js";

// let city = new City("London", 8_982_000);
let product = new Product("Kayak", 275);

// console.log(city.getSummary());
console.log(product.getDetails());

console.log(`Price: ${product.getPrice()}`);

writeTimes();
// console.log(`Get product tax: ${product.tax}`);
// product.tax = 30;

// // (product as any).serialize();
// if (isSerializable(product)) {
// 	product.serialize();
// }

// 'time' decorator is applied on two methods.The 'time' function will be invoked
// once for each decorated method, and the replacements that are returned will be
// used instead of method defined by the classes

// the replacements class featuers provided by the decorators must be suitable
// replacements.The replacement method provided by the 'time' decorator takes no
// argument and returns a string, which matches the signature of the decorated method.
// Compiler will report an error if there is a mismatch between types used by the
// decorated method and the replacement method.

// Using Decorator Context Data :-

// the 'time' decorator demonstrates the basic functionality, but it works by replacing every method
// on which it is applied on with a function that does the same thing, which is'nt usefull in real
// projects.

// When the method decorator is invoked it is provided with two arguments.The first one is the
// original method on which the decorator has been applied, which allows the replacement method to
// invoke the original method.The second argument is an object that implements 'ClassMethodDecoratorContext'
// interface, and which provides helpful context about the method to which the decorator has been
//applied.

// These arguments allows the decorator function to build on the features of the original method
// without modifying it.

// Using Other Types of the Decorator :-
// Methods are only one of the class features for which the decorators can be created.All types of the
// decorators works in much the same way.But each has its own type and context object.

// Two of the replacement methods is created by a decorator were is invoked total of three times.
