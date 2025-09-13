// Controlling Null Parameters Value :
// function calculateTax(
// 	amount: number | null,
// 	discount: number = 0,
// 	...extraFees: number[]
// ) {
// 	if (amount !== null) {
// 		return (
// 			amount * 1.2 -
// 			discount +
// 			extraFees.reduce((total, val) => (total += val), 0)
// 		);
// 	}
// }

// let taxValue = calculateTax(null, 0);
// console.log(`Tax value: ${taxValue}`);

// Understanding the Function Result :-

// compiler will automatically infer the return type & use union if the function returns multiple values.

// Disabling Implicit Return :
// JS functions will return undefined if any path code of the func does'nt reach the return statement.
// To stop this implicit return enable's the compiler option 'noImpicitReturns' :
//now the will report an error if any path code of the func does'nt reach the return statement.

// function calculateTax(
// 	amount: number | null,
// 	discount: number = 0,
// 	...extraFees: number[]
// ) {
// 	if (amount !== null) {
// 		return (
// 			amount * 1.2 -
// 			discount +
// 			extraFees.reduce((total, val) => (total += val), 0)
// 		);
// 	}
// }
// // Error : Not all code paths return a value.

// let taxValue = calculateTax(null, 0);
// console.log(`Tax value: ${taxValue}`);

// function can still return undefined but have to be defined explicitly.

// function calculateTax(
// 	amount: number | null,
// 	discount: number = 0,
// 	...extraFees: number[]
// ) {
// 	if (amount !== null) {
// 		return (
// 			amount * 1.2 -
// 			discount +
// 			extraFees.reduce((total, val) => (total += val), 0)
// 		);
// 	} else {
// 		return undefined;
// 	}
// }

// let taxValue = calculateTax(null, 0);
// console.log(`Tax value: ${taxValue}`);

// Using Type Anotation For Function Results :-

// function calculateTax(
// 	amount: number,
// 	discount: number = 0,
// 	...extraFees: number[]
// ): number {
// 	return (
// 		amount * 1.2 -
// 		discount +
// 		extraFees.reduce((total, val) => (total += val), 0)
// 	);
// }

// let taxValue = calculateTax(100, 0);
// console.log(`Tax value: ${taxValue}`);

// Using void type :

// function calculateTax(
// 	amount: number,
// 	discount: number = 0,
// 	...extraFees: number[]
// ): number {
// 	return (
// 		amount * 1.2 -
// 		discount +
// 		extraFees.reduce((total, val) => (total += val), 0)
// 	);
// }

// let taxValue = calculateTax(100, 0);
// console.log(`Tax value: ${taxValue}`);

// function writeValue(label: string, value: number): void {
// 	console.log(`${label}: ${value}`);
// }

// Tip: u can also express the relationship between function parameters and results using generic features.

//	 Understanding Assert Functions :-

// defination :
//		assert function evaluates an expression condition, and typically throws an error
//		if the result isn't true.

// define a function that takes boolean argument and throws an error if the result is false
// function check(expression: boolean) {
// 	if (!expression) {
// 		throw new Error("Expression is false");
// 	}
// }

// function calculateTax(amount: number | null): number {
// 	// using assert(check) function to narrow type so that the null values will cause an error
// 	// and only number values is used to produce the result
// 	check(typeof amount === "number");
// 	return amount * 1.2;
// }

// let taxAmount: number = calculateTax(100);
// console.log(`Tax Value: ${taxAmount}`);

// the problem in this code is that the TypeScript compiler does'nt understand the check
// fucntion means that only number values will be processed;

// Solution :-
// 		the 'asserts' keyword can be used to denote an assert function,that let's TypeScript
// 		compiler to take assert function into account

// denoting assert function
// function check(expression: boolean): asserts expression {
// 	if (!expression) {
// 		throw new Error("Expression is false");
// 	}
// }

// function calculateTax(amount: number | null): number {
// 	check(typeof amount === "number");
// 	return amount * 1.2;
// }

// let taxAmount: number = calculateTax(100);
// console.log(`Tax Value: ${taxAmount}`);

// 'asserts' keyword is used as the result type of the function followed by the name
// of the parameter that a function asserts

// Now, the TypeScript Compiler takes the effect of the 'check' function into account
// and knows that the calculateTax narrows the type of the amount parameter to exclude
// null values.

//	there is an variation of assert functions that operates on types directly, rather than
// just evaluating an expression

// function checkNumber(val: any): asserts val is number {
// 	if (typeof val !== "number") {
// 		throw new Error("Not a Number");
// 	}
// }

// function calculateTax(amount: number | null): number {
// 	checkNumber(amount);
// 	return amount * 1.2;
// }

// let taxAmount: number = calculateTax(100);
// console.log(`Tax Value: ${taxAmount}`);

// // in this example, the asserts keyword is followed by the 'val is number', which tells the
// TypeScript compiler that the effect of checkNumber function is to ensure that the val
// is of number type.

// 1. understanding the value-checking limitation.
//		the compiler does'nt prevent the assignment of number to a variable
// whose type is an enum. The same problem arises if the function uses an enum
// as its result type, because the compiler allow it return any number value.

// Tip: this is'nt a problem with string enums, which are implemented differently
// behind the scenes, cna be assigned values values only from the enum.

// Understanding Type Guard Limitation :-

// A related problem arises when using type guard.Testing types is done
// using JS 'typeof' keyword, since enums are implemented using JS number
// values, the 'typeof' cannot be used to distinguish 'enum' and 'number'

// function calculateTax(amount: number): number {
// 	return amount * 1.2;
// }

// function writePrice(product: string, price: number): void {
// 	console.log(`Price for the product ${product}: ${price.toFixed(2)}`);
// }

// enum otherEnum {
// 	First = 10,
// 	Second = 20,
// }

// enum Product {
// 	Hat = otherEnum.First + 1,
// 	Gloves = 20,
// 	Umbrella = Hat + Gloves,
// }

// let productValue: Product = Product.Hat;

// if (typeof productValue === "number") {
// 	console.log("Value is a Number");
// }

// let unionValue: number | Product = Product.Hat;
// if (typeof unionValue === "number") {
// 	console.log("Value is a Number");
// }

// Using Constant Enums :-

// TypeScript Compiler creates an object that provides an implementation for
// an enums.

// to demonstrate that how the compiler use an object to implement an enum.
// we defines an enum and contains a statement that assigns an
// enum value to a variable.

// enum Product {
// 	Hat,
// 	Gloves,
// 	Umbrella,
// }

// let productValue = Product.Hat;

// to see how enums are implemented, examines the index.js file in the dist folder.

// const enum Product {
// 	Hat,
// 	Gloves,
// 	Umbrella,
// }

// let productValue = Product.Hat;

// the compiler will inline each reference to the enum, menas that numeric value
// will be used directly.

//  If you examine the index.js file in the dist folder after the compilation is
//  complete, you will see the following code:

//  ...
//  let productValue = 0 /* Product.Hat */;
//  ...

//  The comment is included by the compiler to indicate the relationship between
// number and the enum. The object previously represented the enum is no longer
// included in the compiled code;

//  Const enums may offer a small performance improvement,
// but they do so by disabling the enum feature that allows
// a name to be looked up by named value,

// const enum Product {
// 	Hat,
// 	Gloves,
// 	Umbrella,
// }

// let productValue = Product.Hat;

// if we try to access enum value name from the 'constant enum' will an error.
// let preventName = Product[0]; // Error

// the object used to represent normal enum is responsible for provide lookup
// features and isn't available for constant enum.

// USING LITERAL VALUE TYPES :-
// 		A literal value type specifies the set of values that a variable can hold.

// let restrictedValue: 1 | 2 | 3 = 3;
// console.log(`Value: ${restrictedValue}`);

// try to assign value that is'nt in set of literal vlaue type will cause an error:
// let restrictedValue: 1 | 2 | 3 = 100;
// console.log(`Value: ${restrictedValue}`);

// let restrictedValue: 1 | 2 | 3 = 1;

// let secondValue: 1 | 10 | 100 = 1;

// restrictedValue = secondValue;
// secondValue = 100;
// restrictedValue = secondValue; // error

// console.log(`Value: ${restrictedValue}`);

// Using literals with functions :-

// function calculatePrice(quantity: 1 | 2, price: number): number {
// 	return quantity * price;
// }

// const total = calculatePrice(2, 19.99);
// console.log(`Price: ${total}`);

// // Mixing value type in the literal values

// function getRandomValues(): 1 | 2 | 3 | 4 {
// 	return Math.ceil(Math.random() * 4) as 1 | 2 | 3 | 4;
// }

// enum City {
// 	London = "LON",
// 	Paris = "PAR",
// 	Chicago = "CHI",
// }

// function gerMixedValue(): 1 | "Hello" | true | City.London {
// 	switch (getRandomValues()) {
// 		case 1:
// 			return 1;
// 		case 2:
// 			return "Hello";
// 		case 3:
// 			return true;
// 		case 4:
// 			return City.London;
// 	}
// }

// console.log(`Value: ${gerMixedValue()}`);

// USing overrides(overloads) with literal values :-

// function calculatePrice(quantity: 1 | 2, price: number): number {
// 	return quantity * price;
// }

// const total = calculatePrice(2, 19.99);
// console.log(`Price: ${total}`);

// function getRandomValues(): 1 | 2 | 3 | 4 {
// 	return Math.ceil(Math.random() * 4) as 1 | 2 | 3 | 4;
// }
// Using template literal string type with litral type:-

// function calculatePrice(quantity: 1 | 2, price: number): number {
// 	return quantity * price;
// }

// const total = calculatePrice(2, 19.99);
// console.log(`Price: ${total}`);

// function getRandomValues(): 1 | 2 | 3 | 4 {
// 	return Math.ceil(Math.random() * 4) as 1 | 2 | 3 | 4;
// }

// function getCityString(
// 	city: "London" | "Paris" | "Chicago"
// ): `City: ${"London" | "Paris" | "Chicago"}` {
// 	return `City: ${city}`;
// }

// let str = getCityString("London");
// console.log(str);

// Using type aliases :-
// givng nick name to the complex or combination of types using type aliases.

// function calculatePrice(quantity: 1 | 2, price: number): number {
// 	return quantity * price;
// }

// const total = calculatePrice(2, 19.99);
// console.log(`Price: ${total}`);

// type numVals = 1 | 2 | 3 | 4;

// function getRandomValues(): numVals {
// 	return Math.ceil(Math.random() * 4) as numVals;
// }

// type cities = "London" | "Paris" | "Chicago";
// type cityResponse = `City: ${cities}`;

// function getCityString(city: cities): cityResponse {
// 	return `City: ${city}`;
// }

// let str = getCityString("London");
// console.log(str);

//===========================================================================================================
//									-: CHAPTER NO 10 :-
//===========================================================================================================
//						<<====== :	WORKING WITH OBJECTS : =======>>
//===========================================================================================================

// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = { name: "Umbrella" };

// const product = [hat, gloves, umbrella];

// product.forEach((prod) => {
// 	console.log(`${prod.name}: ${prod.price}`);
// });

// when the objects of different shapes are used together, such as in array,
// the compiler create a type that has common properties of objects it contains
// because they are the only properties that are safe to work with.

// 	USING OBJECT SHAPE TYPE ANOTATION :-

// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = { name: "Umbrella" };

// const product: { name: string; price: number }[] = [hat, gloves, umbrella];

// product.forEach((prod) => {
// 	console.log(`${prod.name}: ${prod.price}`);
// });

// Understand how the shape types fit:-

// to match a type, an object must define all properties in the shape

// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = { name: "Umbrella", price: 30, waterProof: true };

// const product: { name: string; price: number }[] = [hat, gloves, umbrella];

// product.forEach((prod) => {
// 	console.log(`${prod.name}: ${prod.price}`);
// });

// Using Optional Properties for Irregular Shapes :-
// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = { name: "Umbrella", price: 30, waterProof: true };

// const product: { name: string; price?: number; waterProof?: boolean }[] = [
// 	hat,
// 	gloves,
// 	umbrella,
// ];

// product.forEach((prod) => {
// 	console.log(
// 		`${prod.name}: ${prod.price}` + ` Waterproof: ${prod.waterProof}`
// 	);
// });

// A shape type with optional properties can match objects that dont define those properties
// as long required properties are defined

// Including Methods in Shape Types :-

// enum Feature {
// 	Waterproof,
// 	Insulated,
// }

// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = {
// 	name: "Umbrella",
// 	price: 30,
// 	hasFeature: (feature) => feature === Feature.Waterproof,
// };

// const product: {
// 	name: string;
// 	price?: number;
// 	hasFeature?(feature): boolean;
// }[] = [hat, gloves, umbrella];

// product.forEach((prod) => {
// 	console.log(
// 		`${prod.name}: ${prod.price}` +
// 			` Waterproof: ${
// 				prod.hasFeature ? prod.hasFeature(Feature.Waterproof) : false
// 			}`
// 	);
// });

// Using Type Aliases for Shape Types :-

// enum Feature {
// 	Waterproof,
// 	Insulated,
// }

// type Product = {
// 	name: string;
// 	price?: number;
// 	hasFeature?(feature): boolean;
// };

// let hat = { name: "Hat", price: 100 };
// let gloves = { name: "Gloves", price: 75 };
// let umbrella = {
// 	name: "Umbrella",
// 	price: 30,
// 	hasFeature: (feature) => feature === Feature.Waterproof,
// };

// const product: Product[] = [hat, gloves, umbrella];

// product.forEach((prod) => {
// 	console.log(
// 		`${prod.name}: ${prod.price}` +
// 			` Waterproof: ${
// 				prod.hasFeature ? prod.hasFeature(Feature.Waterproof) : false
// 			}`
// 	);
// });

// Using Shape Type Unions :-

// union type is a feature that allows multiple types to be expressed together.
// I we know, type unions are types in their own right and contain the properties
// that are shared by the all of their constituent types.

// type Product = {
// 	id: number;
// 	name: string;
// 	price: number;
// };

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// let hat = { id: 1, name: "Hat", price: 100 };
// let gloves = { id: 2, name: "Gloves", price: 75 };
// let umbrella = { id: 3, name: "Umbrella", price: 30 };
// let bob = { id: "bsmith", name: "Bob", city: "London" };

// let dataItems: (Product | Person)[] = [hat, gloves, umbrella, bob];

// dataItems.forEach((item) => {
// 	console.log(`ID: ${item.id}, Name: ${item.name}`);
// });

// Understanding Union Property Types

// when a union of shape types is created.The type of each common Property
// between then is combined.

// type Product = {
// 	id: number;
// 	name: string;
// 	price: number;
// };

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// // for better understanding creating a type that equivalent to the
// // `Product | Person` union.
// type unionType = {
// 	id: number | string;
// 	name: string;
// };

// let hat = { id: 1, name: "Hat", price: 100 };
// let gloves = { id: 2, name: "Gloves", price: 75 };
// let umbrella = { id: 3, name: "Umbrella", price: 30 };
// let bob = { id: "bsmith", name: "Bob", city: "London" };

// // same result as in above example.
// let dataItems: unionType[] = [hat, gloves, umbrella, bob];

// dataItems.forEach((item) => {
// 	console.log(`ID: ${item.id}, Name: ${item.name}`);
// });

// Using Type Guard for Objects :-

// type Product = {
// 	id: number;
// 	name: string;
// 	price: number;
// };

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// let hat = { id: 1, name: "Hat", price: 100 };
// let gloves = { id: 2, name: "Gloves", price: 75 };
// let umbrella = { id: 3, name: "Umbrella", price: 30 };
// let bob = { id: "bsmith", name: "Bob", city: "London" };

// // same result as in above example.
// let dataItems: (Product | Person)[] = [hat, gloves, umbrella, bob];

// dataItems.forEach((item) => {
// 	if ("city" in item) {
// 		console.log(`ID: ${item.id},Name : ${item.name}, City: ${item.city}`);
// 	} else {
// 		console.log(`ID: ${item.id}, Name: ${item.name}, Price: ${item.price}`);
// 	}
// });

// Type Guarding With Type Pridicate Functions :-

// type Product = {
// 	id: number;
// 	name: string;
// 	price: number;
// };

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// function isPerson(testObj: any): testObj is Person {
// 	return testObj.city !== undefined;
// }

// let hat = { id: 1, name: "Hat", price: 100 };
// let gloves = { id: 2, name: "Gloves", price: 75 };
// let umbrella = { id: 3, name: "Umbrella", price: 30 };
// let bob = { id: "bsmith", name: "Bob", city: "London" };

// // same result as in above example.
// let dataItems: (Product | Person)[] = [hat, gloves, umbrella, bob];

// dataItems.forEach((item) => {
// 	if (isPerson(item)) {
// 		console.log(`ID: ${item.id},Name : ${item.name}, City: ${item.city}`);
// 	} else {
// 		console.log(`ID: ${item.id}, Name: ${item.name}, Price: ${item.price}`);
// 	}
// });

// Using Type InterSections :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// type Employee = {
// 	company: string;
// 	dept: string;
// };
// function isPerson(testObj: any): testObj is Person {
// 	return testObj.city !== undefined;
// }

// let bob = {
// 	id: "bsmith",
// 	name: "Bob",
// 	city: "London",
// 	company: "Microsoft",
// 	dept: "IT",
// };

// // same result as in above example.
// let dataItems: (Person & Employee)[] = [bob];

// dataItems.forEach((item) => {
// 	console.log(`ID: ${item.id},Name : ${item.name}, City: ${item.city},
// Company: ${item.company}, Dept: ${item.dept}`);
// });

// Using Itersection for Data Correletion :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// type Employee = {
// 	id: string;
// 	company: string;
// 	dept: string;
// };

// type EmployedPerson = Person & Employee;

// function correlateData(
// 	peopleData: Person[],
// 	staffData: Employee[]
// ): EmployedPerson[] {
// 	const defaultData = { company: "Unknown", dept: "Unknown" };

// 	return peopleData.map((p) => ({
// 		...p,
// 		...(staffData.find((e) => e.id === p.id) || {
// 			...defaultData,
// 			id: p.id,
// 		}),
// 	}));
// }

// let people: Person[] = [
// 	{ id: "bsmith", name: "Bob Smith", city: "London" },
// 	{ id: "ajones", name: "Alice Jones", city: "Paris" },
// 	{ id: "dpeters", name: "Dora Peters", city: "New York" },
// ];
// let employees: Employee[] = [
// 	{ id: "bsmith", company: "Acme Co", dept: "Sales" },
// 	{ id: "dpeters", company: "Acme Co", dept: "Development" },
// ];

// let dataItems: EmployedPerson[] = correlateData(people, employees);

// dataItems.forEach((item) => {
// 	console.log(`ID: ${item.id},Name : ${item.name}, City: ${item.city}`);
// 	console.log(`ID: ${item.id},Company: ${item.company}, Dept: ${item.dept}`);
// });

// Understanding Itersection Merging :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// type Employee = {
// 	id: string;
// 	company: string;
// 	dept: string;
// };

// type EmployedPerson = Person & Employee;

// function correlateData(
// 	peopleData: Person[],
// 	staffData: Employee[]
// ): EmployedPerson[] {
// 	const defaultData = { company: "Unknown", dept: "Unknown" };

// 	return peopleData.map((p) => ({
// 		...p,
// 		...(staffData.find((e) => e.id === p.id) || {
// 			...defaultData,
// 			id: p.id,
// 		}),
// 	}));
// }

// function writePerson(person: Person) {
// 	console.log(`ID: ${person.id},Name : ${person.name}, City: ${person.city}`);
// }

// function writeEmployee(employee: Employee) {
// 	console.log(
// 		`ID: ${employee.id},Company: ${employee.company}, Dept: ${employee.dept}`
// 	);
// }

// let people: Person[] = [
// 	{ id: "bsmith", name: "Bob Smith", city: "London" },
// 	{ id: "ajones", name: "Alice Jones", city: "Paris" },
// 	{ id: "dpeters", name: "Dora Peters", city: "New York" },
// ];
// let employees: Employee[] = [
// 	{ id: "bsmith", company: "Acme Co", dept: "Sales" },
// 	{ id: "dpeters", company: "Acme Co", dept: "Development" },
// ];

// let dataItems: EmployedPerson[] = correlateData(people, employees);

// dataItems.forEach((item) => {
// 	writePerson(item);
// 	writeEmployee(item);
// });

// Merging Properties with Same Types :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// 	contact: number;
// };

// type Employee = {
// 	id: string;
// 	company: string;
// 	dept: string;
// 	contact: string;
// };

// type EmployedPerson = Person & Employee;

// const person1: EmployedPerson = {
// 	id: "bsmith",
// 	name: "Daniyal Nagori",
// 	city: "Karachi",
// 	dept: "IT",
// 	contact: "Alice",
// };
// const person2: EmployedPerson = {
// 	id: "bsmith",
// 	name: "Daniyal Nagori",
// 	city: "Karachi",
// 	dept: "IT",
// 	contact: 3030404,
// };

// // and the intersection between two primitive types is impossible, hence leads to be inferd as the 'never' type.
// let testType = ({} as EmployedPerson).contact; // using a trick to see the type of the merged contact property in the intersected type.

// The only way to deal with that problem is to make type of contact property to a shape.:-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// 	contact: { name: string };
// };

// type Employee = {
// 	id: string;
// 	company: string;
// 	dept: string;
// 	contact: { phone: number };
// };

// type EmployedPerson = Person & Employee;

// const person1: EmployedPerson = {
// 	id: "bsmith",
// 	name: "Daniyal Nagori",
// 	city: "Karachi",
// 	dept: "IT",
// 	company: "Microsoft",
// 	contact: {
// 		name: "Alice",
// 		phone: 34,
// 	},
// };
// const person2: EmployedPerson = {
// 	id: "bsmith",
// 	name: "Daniyal Nagori",
// 	city: "Karachi",
// 	dept: "IT",
// 	company: "Google",
// 	contact: {
// 		name: "bsmith",
// 		phone: 34,
// 	},
// };

// // and the intersection between two primitive types is impossible, hence leads to be inferd as the 'never' type.
// let testType = ({} as EmployedPerson).contact; // using a trick to see the type of the merged contact property in the intersected type.

// Merging Methods :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// 	getContact(field: string): string;
// };

// type Employee = {
// 	id: string;
// 	company: string;
// 	dept: string;
// 	getContact(field: number): number;
// };

// type EmployedPerson = Person & Employee;

// let person1: EmployedPerson = {
// 	id: "bsmith",
// 	name: "Daniyal Nagori",
// 	city: "Karachi",
// 	dept: "IT",
// 	company: "Microsoft",
// 	getContact(field: string | number): any {
// 		return typeof field === "string" ? "Alice" : 1453;
// 	},
// };
// let typeTest = person1.getContact;
// let stringParameterReturn = person1.getContact("string");
// let numberParameterReturn = person1.getContact(1);

// to match a type, the object must contain all properties defined by the type. The compiler
// will still match an object if it has aditional properties that are not defined by the shape type.
// but here is an exeption if we are using an shape type as type anotation for an object we are
// creating using literal object syntaz, then the contructing object must adhere exactly as in the
// shape type.
// type PersonB = {
// 	name: string;
// 	age: number;
// }

//// Error: must be adhere exactly to the shape type
// let o1: PersonB = {
// 	name: "a",
// 	age: 12,
// 	id: "d"
// }

// let o1 = {
// 	name: "a",
// 	age: 12,
// 	id: "d"
// }

// still match if the object in the array contain more properties than the
// shape type, the excessive properties will be excluded.
// const data: PersonB[] = [o1];

// data.forEach(e => {
// only name and age are acessable cause there are defined by the shape
// 	console.log(`Name: ${e.name}, age: ${e.age}`);

// });

//====================> CHAPTER 11

//===================================================================================================================
//==========================>>	>>	  WORKING CLASSES AND INTERFACES	<<	<<=======================================
//===================================================================================================================

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// type Employee = {
// 	id: string;
// 	name: string;
// 	dept: string;
// 	city: string;
// 	writeDept: () => void;
// };

// const Employee = function (
// 	id: string,
// 	name: string,
// 	dept: string,
// 	city: string
// ) {
// 	this.id = id;
// 	this.name = name;
// 	this.dept = dept;
// 	this.city = city;
// };

// Employee.prototype.writeDept = function () {
// 	console.log(`${this.name} works in the ${this.dept}`);
// };

// let salesEmployee = new Employee("fvega", "Fidel Vega", "Sales", "Paris");

// salesEmployee.writeDept();

// let data: (Person | Employee)[] = [
// 	{ id: "bsmith", name: "Bob Smith", city: "London" },
// 	{ id: "ajones", name: "Alice Jones", city: "Paris" },
// 	{ id: "dpeters", name: "Dora Peters", city: "New York" },
// 	salesEmployee,
// ];

// data.forEach((item) => {
// 	if ("dept" in item) {
// 		item.writeDept();
// 	} else {
// 		console.log(`${item.id}, ${item.name}, ${item.city}`);
// 	}
// });

//  Using Classes :-

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// class Employee {
// 	id: string;
// 	name: string;
// 	dept: string;
// 	city: string;

// 	constructor(id: string, name: string, dept: string, city: string) {
// 		this.id = id;
// 		this.name = name;
// 		this.dept = dept;
// 		this.city = city;
// 	}

// 	writeDept() {
// 		console.log(`${this.name} works in ${this.dept}.`);
// 	}
// }

// let salesEmployee = new Employee("fvega", "Fidel Vega", "Sales", "Paris");

// console.log(salesEmployee);

// let data: (Person | Employee)[] = [
// 	{ id: "bsmith", name: "Bob Smith", city: "London" },
// 	{ id: "ajones", name: "Alice Jones", city: "Paris" },
// 	{ id: "dpeters", name: "Dora Peters", city: "New York" },
// 	salesEmployee,
// ];

// data.forEach((item) => {
// 	if (item instanceof Employee) {
// 		item.writeDept();
// 	} else {
// 		console.log(`${item.id}, ${item.name}, ${item.city}`);
// 	}
// });

// Using the Acess Control Keywords :-

// three main access control keywords
// public
// private
// protected

// using JS private fields to.
// defining read only properties to.

// type Person = {
// 	id: string;
// 	name: string;
// 	city: string;
// };

// class Employee {
// 	public readonly id: string;
// 	public name: string;
// 	#dept: string;
// 	public city: string;

// 	constructor(id: string, name: string, dept: string, city: string) {
// 		this.id = id;
// 		this.name = name;
// 		this.#dept = dept;
// 		this.city = city;
// 	}

// 	writeDept() {
// 		console.log(`${this.name} works in ${this.#dept}.`);
// 	}
// }

// let salesEmployee = new Employee("fvega", "Fidel Vega", "Sales", "Paris");

// salesEmployee.writeDept();
// console.log(salesEmployee.dept);
// salesEmployee.id = "fvate";

// Simplying Class Constructor :-

// Using Acessors (get, set);
// Adding Indirection in Accessors;
// omitting backing field;
// Using auto accessors.
// Using Class inheritance

// class Person {
// 	constructor(public id: string, public name: string, public city: string) {}
// }

// class Employee extends Person {
// 	constructor(
// 		public readonly id: string,
// 		public name: string,
// 		private dept: string,
// 		city: string
// 	) {
// 		super(id, name, city);
// 	}

// 	writeDept() {
// 		console.log(`${this.name} works in ${this.dept}.`);
// 	}
// }

// class Customer extends Person {
// 	constructor(
// 		public readonly id: string,
// 		public name: string,
// 		public city: string,
// 		public creditLimit: number
// 	) {
// 		super(id, name, city);
// 	}
// }
// class Supplier extends Person {
// 	constructor(
// 		public readonly id: string,
// 		public name: string,
// 		public city: string,
// 		public companyName: string
// 	) {
// 		super(id, name, city);
// 	}
// }

// let data: Person[] = [
// 	new Employee("fvega", "Fidel Vega", "Sales", "Paris"),
// 	new Customer("ajones", "Alice Jones", "London", 500),
// ];

// data.push(new Supplier("dpeters", "Dora Peters", "New York", "Acme"));

// data.forEach((item) => {
// 	console.log(`${item.name}, ${item.city}`);

// 	if (item instanceof Employee) {
// 		item.writeDept();
// 	} else if (item instanceof Customer) {
// 		console.log(`Customer ${item.name} has ${item.creditLimit} limit`);
// 	} else if (item instanceof Supplier) {
// 		console.log(`Supplier ${item.name} works for ${item.companyName}`);
// 	}
// });

// Using an Abstract Class :-

// Type Guarding an Abstract Class :-
// extending an interface:-
// defining optional property to an interface :-
// defining an abstract interface implementation :-

// interface Person {
// 	name: string;
// 	getDetails(): string;

// 	dogName?: string;
// 	getDogDetails?(): string;
// }

// // abtract interface implementation
// abstract class AbstractDogOwner implements Person {
// 	abstract name: string;
// 	abstract dogName?: string;

// 	abstract getDetails(): string;

// 	getDogDetails(): string {
// 		if (this.dogName) {
// 			return `${this.name} has a dog called ${this.dogName}`;
// 		}
// 	}
// }

// class DogOwningCustomer extends AbstractDogOwner {
// 	constructor(
// 		public readonly id: string,
// 		public name: string,
// 		public city: string,
// 		public creditLimit: number,
// 		public dogName: string
// 	) {
// 		super();
// 	}

// 	getDetails(): string {
// 		return `${this.name} has ${this.creditLimit} limit`;
// 	}
// }

// let alice = new DogOwningCustomer(
// 	"ajones",
// 	"Alice Jones",
// 	"London",
// 	500,
// 	"Fido"
// );

// if (alice.getDogDetails) {
// 	console.log(alice.getDogDetails());
// }

// Type Guarding an Interface :-

// interface Person {
// 	name: string;
// 	getDetails(): string;
// }

// interface Product {
// 	name: string;
// 	price: number;
// }
// class Employee implements Person {
// 	constructor(public name: string, public company: string) {}

// 	getDetails(): string {
// 		return `${this.name} works for ${this.company}`;
// 	}
// }

// class sportsProduct implements Product {
// 	constructor(
// 		public name: string,
// 		public cotegory: string,
// 		public price: number
// 	) {}
// }

// let data: (Person | Product)[] = [
// 	new Employee("Bob Smith", "Acme"),
// 	new sportsProduct("Running", "Running", 90.5),
// 	new Employee("Dora Peters", "RigCo"),
// ];

// data.forEach((item) => {
// 	if ("getDetails" in item) {
// 		console.log(`Person: ${item.getDetails()}`);
// 	} else {
// 		console.log(`Product: ${item.name}, ${item.price}`);
// 	}
// });

// DYNAMICALLY CREATING PROPERTIES :-

interface Product {
	name: string;
	price: number;
}
class sportsProduct implements Product {
	constructor(
		public name: string,
		public cotegory: string,
		public price: number
	) {}
}

class ProductGroup {
	constructor(...initialsProducts: [string, Product][]) {
		initialsProducts.forEach((p) => (this[p[0]] = p[1]));
	}

	// signature index
	[key: string]: Product;
}

let group = new ProductGroup([
	"shoes",
	new sportsProduct("shoes", "Running", 90.5),
]);

group.hat = new sportsProduct("Hat", "Skiing", 20);

// if ("hat" in group && "boots" in group) {
// 	let total = group.hat.price + group.boots.price;
// console.log(`Total: ${total}`);
// }

let total = group.hat.price + (group.boots?.price ?? 0);
console.log(`Total: ${total}`);
