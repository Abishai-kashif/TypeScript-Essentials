// Understanding JS Object Inheritance

// let hat = {
//   name: "Hat",
//   price: 100,

//   getIncomeTax() {
//     return Number(this.price) * 1.2;
//   },
// };

// let boots = {
//   name: "Boots",
//   price: 100,

//   getIncomeTax() {
//     return Number(this.price) * 1.2;
//   },
// };

// let hatPrototype = Object.getPrototypeOf(hat);
// console.log(`Hat Prototype: ${hatPrototype}`);

// let bootsPrototype = Object.getPrototypeOf(boots);
// console.log(`Boots Prototype: ${bootsPrototype}`);

// console.log(`common protypes: ${hatPrototype === bootsPrototype}`);

// console.log(`Hat: ${hat.price}, ${hat.getIncomeTax()}`);
// console.log(`toString: ${hat.toString()}`);

// hatPrototype.toString = function () {
//   return `toString: Name: ${this.name}, Price:${this.price}`;
// };

// let productProto = {
//   toString: function () {
//     return `toString: Name: ${this.name}, Price:${this.price}`;
//   },
// };

// Object.setPrototypeOf(hat, productProto);
// Object.setPrototypeOf(boots, productProto);

// console.log(hat.toString());
// console.log(boots.toString());

// hat & boots -> productProto -> object(prototype)

// Using the Contructor Functions :

// defining contructor is two step process

// 1. function that configure the properties of the object
// let product = function (name, price) {
//   (this.name = name), (this.price = price);
// };

// // 2. sets the prototype property of the contructor for all the objects created using the constructor
// product.prototype.toString = function () {
//   return `toString: Name: ${this.name}, Price:${this.price}`;
// };

// // new constructor used for chaining the prototype

// // chaining must contain two step process
// let taxedProduct = function (name, price, taxRate) {
//   // 1. use the call method to invoke the next constructor
//   // so that the objects are created correctly
//   product.call(this, name, price);
//   this.taxRate = taxRate;
// };

// // second step is to link prototypes together
// Object.setPrototypeOf(taxedProduct.prototype, product.prototype);

// taxedProduct.prototype.getIncomeTax = function () {
//   return Number(this.price) * this.taxRate;
// };

// taxedProduct.prototype.toTaxString = function () {
//   return `toString: Name: ${this.name}, Price:${
//     this.price
//   }, Tax: ${this.getIncomeTax()}`;
// };

// let hat = new taxedProduct("Hat", 100, 1.2);
// let boots = new product("Boots", 100);

// console.log(hat.toTaxString());
// console.log(hat.toString()); // hat -> taxedProduct.prototype -> product.prototype -> object(prototype)
// console.log(boots.toString()); // boots -> product.prototype -> object(prototype)

// // OVERIDING prototypes method :
// taxedProduct.prototype.toString = function () {
//   let chainResult = product.prototype.toString.call(this);
//   console.log(`I am Overridden Method: ${chainResult}`);
// };

// hat.toString();
// // DEFINING STATIC METHODS & PROPERTIES FOR CONSTRUCTORS FUNC:

// // Understanding Static Methods :

// // object.setPrototypeOf is a static method
// // means its only accessable through the
// // Object contructor but not by instance
// // created from it

// let myObj = new Object();

// // myObj.setPrototypeOf(myObj, product.prototype); // error
// Object.setPrototypeOf(myObj, product.prototype);

// // Defining Static Methods :
// // remember JS func are objects & props can be freely added
// // to objects & removed from it.

// // adding static method
// product.process = (...products) =>
//   products.forEach((p) => console.log("process: ", p.toString()));

// // adding static prop
// product.staticProp = "I am static property of product";

// // using static method through constructor func object
// product.process(new product("Hat", 100), new product("Boots", 100));

// // using static prop through constructor func object
// console.log(product.staticProp); // works

// // try to access the static prop of constructor
// // through the instances created from it will
// // not going to work
// let shirt = new product("Shirt", 100);
// console.log(shirt.staticProp); // undifined

// USING CLASSES IN JAVASCRIPT :

// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     toString() {
//         return `toString: Name: ${this.name}, Price: ${this.price}`;
//     }
// }

// inheritance:
// class TaxedProduct extends Product {
//   constructor(name, price, taxRate = 1.2) {
//     super(name, price);
//     this.taxRate = taxRate;
//   }

//   toString() {
//     const chainResult = super.toString();
//     return `${chainResult}, taxRate: ${this.taxRate}`;
//   }
// }

// let hat = new TaxedProduct("Hat", 100);
// let boots = new TaxedProduct("Boots", 100, 1.3);

// console.log(hat.toString());
// console.log(boots.toString());

// //Defining static method :

// class TaxedProduct extends Product {
//   constructor(name, price, taxRate = 1.2) {
//     super(name, price);
//     this.taxRate = taxRate;
//   }

//   getPriceIncTax() {
//     return Number(this.price) * this.taxRate;
//   }

//   toString() {
//     const chainResult = super.toString();
//     return `${chainResult}, taxRate: ${this.getPriceIncTax()}`;
//   }

//   static process(...product) {
//     product.forEach((p) => console.log(p.toString()));
//   }
// }

// let hat = new TaxedProduct("Hat", 100);
// let boots = new TaxedProduct("Boots", 100, 1.3);

// console.log(hat.toString());
// // boots.process(new TaxedProduct("shirt", 200)); error
// TaxedProduct.process(new TaxedProduct("Boots", 100, 1.3));

// Using private fields, properties & methods:

// class TaxedProduct extends Product {
//     #isForSale = true;
//     constructor(name, price, taxRate = 1.2) {
//         super(name, price);
//         this.taxRate = taxRate;
//     }

//     getPriceIncTax() {
//         return Number(this.price) * this.taxRate;
//     }

//     toString() {
//         const chainResult = super.toString();
//         return `${chainResult}, ${this.#getDetail()}`;
//     }

//     static process(...product) {
//         product.forEach((p) => console.log(p.toString()));
//     }

//     #getDetail() {
//         return `Tax: ${this.getPriceIncTax()}`;
//     }

//     isForSale() {
//         return this.#isForSale ? "yes" : "no";
//     }
// }

// let hat = new TaxedProduct("Hat", 100);
// let boots = new TaxedProduct("Boots", 100, 1.3);

// console.log(hat.toString());
// boots.process(new TaxedProduct("shirt", 200)); error
// TaxedProduct.process(new TaxedProduct("Boots", 100, 1.3));

// console.log(hat.#getDetail()); // error if try to access private method outside class

// console.log(hat.isForSale());

// iterators :
// function createProductIterator() {
//     const hat = new Product("Hat", 100);
//     const boots = new Product("Boots", 100);
//     const umbrella = new Product("Umbrella", 100);

//     let lastVal;
//     return {
//         next() {
//             switch (lastVal) {
//                 case undefined:
//                     lastVal = hat;
//                     return { value: hat, done: false };
//                 case hat:
//                     lastVal = boots;
//                     return { value: boots, done: false };
//                 case boots:
//                     lastVal = umbrella;
//                     return { value: umbrella, done: false };
//                 case umbrella:
//                     return { value: undefined, done: true };
//             }
//         },
//     };
// }

// Generators :
// function* createProductIterator() {
//     yield new Product("Hat", 100);
//     yield new Product("Boots", 100);
//     yield new Product("Umbrella", 100);
// }

// const iterator = createProductIterator();
// let result = iterator.next();

// while (!result.done) {
//     console.log(result.value.toString());
//     result = iterator.next();
// }

// Defining Iterable Objects :

// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     toString() {
//         return `toString: Name: ${this.name}, Price: ${this.price}`;
//     }
// }

// class GiftPack {
//     constructor(name, product1, product2, product3) {
//         this.name = name;
//         this.product1 = product1;
//         this.product2 = product2;
//         this.product3 = product3;
//     }

//     getTotalPrice() {
//         return [this.product1, this.product2, this.product3].reduce(
//             (total, p) => total + p.price,
//             0
//         );
//     }

//     // naming generator function to Symbol.iterator to get an iterable object
//     *[Symbol.iterator]() {
//         yield this.product1;
//         yield this.product2;
//         yield this.product3;
//     }
// }

// const winter = new GiftPack(
//     "winter",
//     new Product("Hat", 100),
//     new Product("Boots", 80),
//     new Product("Gloves", 23)
// );

// console.log(`Total Price of the products: ${winter.getTotalPrice()}`); // 203

// // explicitly invoking the generator func to get an iterable object
// // [...winter.getGenerator()].forEach((p) => console.log(`Product: ${p}`));

// // console.log([...winter]);  // error: winter is not iterable

// [...winter].forEach((p) => console.log(`Product: ${p}`)); // iterable object

// I have no longer have to invoke the method to get the generator which produces clearer & more elegant code

// Using JavaScript Collections :

// Storing data by key using an object :

// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     toString() {
//         return `toString: Name: ${this.name}, Price: ${this.price}`;
//     }
// }

// let data = {
//     hat: new Product("Hat", 100),
// };

// data.boots = new Product("Boots", 100);

// Object.keys(data).forEach((key) => console.log(data[key].toString()));
// console.log(Object.values(data));

// Storing data by key using map :

// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     toString() {
//         return `toString: Name: ${this.name}, Price: ${this.price}`;
//     }
// }

// let data = new Map();

// data.set("hat", new Product("Hat", 100));
// data.set("boots", new Product("Boots", 100));

// // console.log(data);

// [...data.keys()].forEach((key) => console.log(data.get(key).toString()));

// console.log([...data.entries()]);
// console.log([...data]);

// Using Symbols for Map Keys :

// class Product {
//     constructor(name, price) {
//         this.id = Symbol();
//         this.name = name;
//         this.price = price;
//     }
// }

// class Supplier {
//     constructor(name, productids) {
//         this.name = name;
//         this.productids = productids;
//     }
// }

// let acmeProducts = [new Product("Hat", 100), new Product("Boots", 100)];
// let zoomProducts = [new Product("Hat", 100), new Product("Boots", 100)];

// let products = new Map();

// [...acmeProducts, ...zoomProducts].forEach((p) => products.set(p.id, p));

// let suppliers = new Map();

// suppliers.set(
//     "acme",
//     new Supplier(
//         "acme co",
//         acmeProducts.map((p) => p.id)
//     )
// );
// suppliers.set(
//     "zoom",
//     new Supplier(
//         "zoom shoes",
//         zoomProducts.map((p) => p.id)
//     )
// );

// suppliers
//     .get("acme")
//     .productids.forEach((id) => console.log(`Name: ${products.get(id).name}`));

// Symbols allow me to store object with identicle properties in Map without any  in keys names

// Storing Data by Index :
// Using Sets in JS :

// class Product {
//     constructor(name, price) {
//         this.id = Symbol();
//         this.name = name;
//         this.price = price;
//     }
// }

// let product = new Product("Hat", 100);

// let productArray = [];
// let productSet = new Set();

// for (let i = 0; i < 5; i++) {
//     productArray.push(product);
//     productSet.add(product);
// }

// console.log(`Array length: ${productArray.length}`); // 5
// console.log(`Set size: ${productSet.size}`); // 1

// productSet.add("value1");
// productSet.has("value1") ? console.log("Yes") : console.log("No");

// console.log([...productSet.values()]);
// console.log(...productSet);
// console.log(productSet);

//                      * USING MODULES IN JS *

// Defining the module type :

// before using the module I need to configure the module type in the package.json file.

// 1.  module: "commonjs"   - for commonjs modules
// 2.  module: "modules"        - for ECMAScript modules

// Creating JS modules :
//                   to create JS modules, I added a file called 'tax.js' in the primer2 folder

// Using JS modules :

// import keyword is used to declare a dependency on the module.The import keyword is followed by an
// identifier that is the name of function in the module.The from keyword follows by the identifier
// which is then followed by the location of the module file.

// import calcTax from "./tax.js";   // relative path

// class Product {
//     constructor(name, price) {
//         this.id = Symbol();
//         this.name = name;
//         this.price = price;
//     }
// }

// let product = new Product("Hat", 100);
// let taxedPrice = calcTax(product.price);
// console.log(`Name: ${product.name}, Taxed price: ${taxedPrice}`);

//  Exporting named feature from a module : (author's preferable aproach)

// Importing named feature :
// import { calculateTax } from "./tax.js";

// class Product {
//     constructor(name, price) {
//         this.id = Symbol();
//         this.name = name;
//         this.price = price;
//     }
// }

// let product = new Product("Hat", 100);
// let taxedPrice = calculateTax(product.price);
// console.log(`Name: ${product.name}, Taxed price: ${taxedPrice}`);

// The named feature to be imported is specified inside curly braces & be used by his name.
// importing named & default features :

// import calcTaxandSum, { calculateTax } from "./tax.js";
// class Product {
//     constructor(name, price) {
//         this.id = Symbol();
//         this.name = name;
//         this.price = price;
//     }
// }

// let product = new Product("Hat", 100);
// let taxedPrice = calculateTax(product.price);
// console.log(`Name: ${product.name}, Taxed price: ${taxedPrice}`);

// let products = [new Product("Gloves", 23), new Product("Boots", 100)];
// let totalPrices = calcTaxandSum(...products.map((p) => p.price));
// console.log(`Total price: ${totalPrices.toFixed(2)}`);

// Defining Multiple Named Features in a Module :
// to demonstrate that I added a file called utils.js in the primer2 folder
import calcTaxandSum, { calculateTax } from "./tax.js";
import { printDetails, applyDiscount } from "./utils.js";
// when importing from a module that contain multiple named features, the name of the features that
// are used are specified in curly braces & separated by commas.

class Product {
    constructor(name, price) {
        this.id = Symbol();
        this.name = name;
        this.price = price;
    }
}

let product = new Product("Hat", 100);
applyDiscount(product, 10);
// let taxedPrice = calculateTax(product.price);
printDetails(product);

let products = [new Product("Gloves", 23), new Product("Boots", 100)];
let totalPrices = calcTaxandSum(...products.map((p) => p.price));
console.log(`Total price: ${totalPrices.toFixed(2)}`);
