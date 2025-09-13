// TS provides Generic Iterators
// support for iterators is an common feature for classes that operates on other types, such as
// collections.TS provides generic iterator interface for describing Iterators and their results

// * Iterator<T> : describes an object whose next method returns 'IteratorResult<T>' objects
// * IteratorResult<T> : describes the result of an iterator whose value type is T, or fix done
// * Iterable<T> :- describes an object [Symbol.iterator](): IterableIterator<T>
/// * IterableIterator<T>: describes an object who defines next method as well as Symbol.iterator property.

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// type ShapeType = { name: string };

// class Collection<T extends ShapeType> {
// 	private items: Map<string, T>;

// 	constructor(private initialitems: T[] = []) {
// 		this.items = new Map<string, T>();

// 		this.add(...initialitems);
// 	}

// 	values(): Iterator<T> {
// 		return this.items.values();
// 	}

// 	add(...newItems: T[]): void {
// 		newItems.forEach((newItem) => this.items.set(newItem.name, newItem));
// 	}

// 	get(name: string): T {
// 		return this.items.get(name);
// 	}

// 	get count() {
// 		return this.items.size;
// 	}
// }

// let productCollection: Collection<Product> = new Collection(products);
// console.log(`There are ${productCollection.count} products`);

// const iterator: Iterator<Product> = productCollection.values();

// let result: IteratorResult<Product> = iterator.next();

// while (!result.done) {
// 	console.log(`Product: ${result.value.name}, ${result.value.price}`);
// 	result = iterator.next();
// }

// combining Iterables and Iterators :-
// the 'IterableIterator<T>' interface used to describe objects who define 'next'
// and 'Symbol.iterator' properties.Objects that implement 'IterableIterator<T>' can
// be used more elegantly.

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// type ShapeType = { name: string };

// class Collection<T extends ShapeType> {
// 	private items: Map<string, T>;

// 	constructor(private initialitems: T[] = []) {
// 		this.items = new Map<string, T>();

// 		this.add(...initialitems);
// 	}

// 	values(): IterableIterator<T> {
// 		return this.items.values();
// 	}

// 	add(...newItems: T[]): void {
// 		newItems.forEach((newItem) => this.items.set(newItem.name, newItem));
// 	}

// 	get(name: string): T {
// 		return this.items.get(name);
// 	}

// 	get count() {
// 		return this.items.size;
// 	}
// }

// let productCollection: Collection<Product> = new Collection(products);
// console.log(`There are ${productCollection.count} products`);

// [...productCollection.values()].forEach((p) => {
// 	console.log(`Product: ${p.name}, ${p.price}`);
// });

// The values method returns an IterableIterator<T> object, Which it can do so because the result
// of the Maps values method define all the members specified by the IterableIterator<T> interface.
// The combined interface allows the result of the values method to be iterated directly.

// Creating an Iterable class :-
// classes that defines the 'Symbol.iterator' property can implement the 'Iterable<T>' interface.
// Which allows iteration without needing to invoke a method or read a property.

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// type ShapeType = { name: string };

// class Collection<T extends ShapeType> implements Iterable<T> {
// 	private items: Map<string, T>;

// 	constructor(private initialitems: T[] = []) {
// 		this.items = new Map<string, T>();

// 		this.add(...initialitems);
// 	}

// 	add(...newItems: T[]): void {
// 		newItems.forEach((newItem) => this.items.set(newItem.name, newItem));
// 	}

// 	get(name: string): T {
// 		return this.items.get(name);
// 	}

// 	get count() {
// 		return this.items.size;
// 	}

// 	[Symbol.iterator](): Iterator<T> {
// 		return this.items.values();
// 	}
// }

// let productCollection: Collection<Product> = new Collection(products);
// console.log(`There are ${productCollection.count} products`);

// [...productCollection].forEach((p) => {
// 	console.log(`Product: ${p.name}, ${p.price}`);
// });

// USING INDEX TYPES :-

//  The Collection<T> class restricts the types it can accept using a shape type, which
// ensures that all the objects it deals with have a name property that can be used as the
// key to store and retrieve objects in the Map.
// TS provides the set of related features, that allow any property defined by an
// obj to be used as a key while preserving type safety.

import { Product, Person, City, Employee } from "./dataTypes.js";

// Using Index Type Query :-
// the keyof keyword, known as the index type query operator, returns the union of
// property names defined by the type.

//       : "name"|"price"
// let myVar: keyof Product = "name";
// myVar = "price";
// myVar = "someOtherName"  // error

// the 'keyof' keyword can be used to constrain the generic type parameter so that they
// can be only be typed to match the properties of another type.

// we can also provide type args explicitly, which reveals an aspect of index type
// query operator that can be confusing.

// function getValue<T, K extends keyof T>(item: T, keyName: K) {
// 	console.log(`Value: ${item[keyName]}`);
// }

// let p = new Product("Running Shoes", 100);
// getValue<Product, "name">(p, "name");
// getValue(p, "price");

// let e = new Employee("Bob Smith", "Sales");
// getValue(e, "name");
// getValue(e, "role");

// as, a generic type argument 'name' is literal value type that satiesfies the
// constraint 'keyof T'.As a function argument 'name' is a value which will be used
// by the JS runtime when the code is executed.

// Using Indexed Access Operator :-
// Indexed access operator is used to get the type of the one or more properties.

type typePrice = Product["price"];
type typeAll = Product[keyof Product];

// The indexed access operator is expressed as square brackets following a type.
// The indexed access operator works on literal value type, which means it can
// be used with index type quiries.

// The indexed access operator is commonly used with generic type, which allows
// property types to be handled safely even though the specific type that will be
// used are unknown

// function getValue<T, K extends keyof T>(item: T, keyName: K): T[K] {
// 	return item[keyName];
// }

// let p = new Product("Running Shoes", 100);

// console.log(getValue<Product, "name">(p, "name"));
// console.log(getValue(p, "price"));

// let e = new Employee("Bob Smith", "Sales");
// console.log(getValue(e, "name"));
// console.log(getValue(e, "role"));

// The indexed access operator in listing, T[K],tells the compiler that the result
// of the getValue function will have the type of the property whose name is name
// specified the keyof type argument.Leaving the compiler to determine the result
// based on the generic type argument.

// Using Index Types for Collection<T> class.
// using index types allows me to change Collection<T> class so it can stores the
// any type of objects not just those that defines the name property.

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// class Collection<T, K extends keyof T> implements Iterable<T> {
// 	private items: Map<T[K], T>;

// 	constructor(initialitems: T[] = [], private propertyName: K) {
// 		this.items = new Map<T[K], T>();

// 		this.add(...initialitems);
// 	}

// 	add(...newItems: T[]): void {
// 		newItems.forEach((newItem) =>
// 			this.items.set(newItem[this.propertyName], newItem)
// 		);
// 	}

// 	get(key: T[K]): T {
// 		return this.items.get(key);
// 	}

// 	get count() {
// 		return this.items.size;
// 	}

// 	[Symbol.iterator](): Iterator<T> {
// 		return this.items.values();
// 	}
// }

// const productCollection: Collection<Product, "name"> = new Collection(
// 	products,
// 	"name"
// );
// console.log(`There are ${productCollection.count} products.`);

// const itemByKey = productCollection.get("Hat");
// console.log(`Item: ${itemByKey.name}, ${itemByKey.price}`);

// the result of the index types in the listing, are that any property can be used
// to store objects and that any type of objects can be stored.

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// class Collection<T, K extends keyof T> implements Iterable<T> {
// 	private items: Map<T[K], T>;

// 	constructor(initialitems: T[] = [], private propertyName: K) {
// 		this.items = new Map<T[K], T>();

// 		this.add(...initialitems);
// 	}

// 	add(...newItems: T[]): void {
// 		newItems.forEach((newItem) =>
// 			this.items.set(newItem[this.propertyName], newItem)
// 		);
// 	}

// 	get(key: T[K]): T {
// 		return this.items.get(key);
// 	}

// 	get count() {
// 		return this.items.size;
// 	}

// 	[Symbol.iterator](): Iterator<T> {
// 		return this.items.values();
// 	}
// }

// const productCollection = new Collection(products, "price");
// console.log(`There are ${productCollection.count} products.`);

// const itemByKey = productCollection.get(100);
// console.log(`Item: ${itemByKey.name}, ${itemByKey.price}`);

// Map Types

// type mapping can be used to create new types by looping over the union of keys;
// we cancombine them with additional type features like
// * indexed access operator (to looked up key types)
// * key of operator (to generate the union of keys)
// * generic type parameter (to make type more elegant)

// type Point = {
// 	x: number;
// 	y: number;
// };

// Basic syntax for type mapping
// type ReadonlyPoint = {
// 	[loop]: output type
// };

// type Readonly<T> = {
// 	readonly [key in keyof T]: T[key];
// };

// const origin: Readonly<Point> = {
// 	x: 0,
// 	y: 0,
// };

// origin.x = 100;

// Using Type Mapping :-

// Mapped types are created by appling a transformation to the properties of an existing type.
// To understand how mapped types work is to create one that process a type but does'nt make
// any changes.

// type MappedProduct = {
// 	[P in keyof Product]: Product[P];
// };

// let p: MappedProduct = {
// 	name: "kayak",
// 	price: 275,
// };

// console.log(`Mapped type ${p.name}, ${p.price}`);

// Changing Mapping Names and Types :-
// the previous example did'nt transforms the property names and types during mapping.But the mapping is
// more flexible & there is support for changing both name and type of the properties in mapped type.

// type MappedProduct = {
// 	[P in keyof Product]: Product[P]; // changing the name of the propz in the mapped type.
// };

// let p: MappedProduct = {
// 	name: "kayak",
// 	price: 275,
// };

// console.log(`Mapped type ${p.name}, ${p.price}`);

// type AllowStrings = {
// 	[P in keyof Product]: Product[P] | string;
// };

// let q: AllowStrings = {
// 	name: "kayak",
// 	price: "275",
// };
// console.log(`Changed type # 1: ${q.name}, ${q.price}`);

// type ChangeNames = {
// 	[P in keyof Product as `${P}Property`]: Product[P];
// };

// let r: ChangeNames = {
// 	nameProperty: "kayak",
// 	priceProperty: 275,
// };
// console.log(`Changed type # 2: ${r.nameProperty}, ${r.priceProperty}`);

// Using Generic Type Parameter with Mapped Types :-
// mapped types become more usefull when they defined the generic type parameter,which allows the mapping
// they describe to applied on the broader range of types.

// Mapped<T> defines the generic type parameter named T, which is the type to be transformed
// type Mapped<T> = {
// 	[P in keyof T]: T[P];
// };

// const p: Mapped<Product> = {
// 	name: "kayak",
// 	price: 275,
// };
// console.log(`Mapped type: ${p.name}, ${p.price}`);

// const c: Mapped<City> = {
// 	name: "London",
// 	population: 30_0000,
// };
// console.log(`Mapped type: ${c.name}, ${c.population}`);

// Changing Properties Optionality and Mutabiltity :-
// Mapped types can change the properties to make them optional or required and to add or remove the
// readonly keyword.

// type MakeOptional<T> = {
// 	[P in keyof T]?: T[P];
// };

// type MakeRequired<T> = {
// 	[P in keyof T]-?: T[P];
// };

// type makeReadOnly<T> = {
// 	readonly [P in keyof T]: T[P];
// };

// type MakeReadWrite<T> = {
// 	-readonly [P in keyof T]: T[P];
// };

// type OptionalType = MakeOptional<Product>;
// type RequiredType = MakeRequired<OptionalType>;
// type ReadonlyType = makeReadOnly<RequiredType>;
// type readWriteType = MakeReadWrite<ReadonlyType>;

// let p: readWriteType = {
// 	name: "kayak",
// 	price: 275,
// };
// console.log(`Mapped type: ${p.name}, ${p.price}`);

// Using basic built-in mappings :-

// type MakeOptional<T> = {
// 	[P in keyof T]?: T[P];
// };

// type MakeRequired<T> = {
// 	[P in keyof T]-?: T[P];
// };

// type makeReadOnly<T> = {
// 	readonly [P in keyof T]: T[P];
// };

// type MakeReadWrite<T> = {
// 	-readonly [P in keyof T]: T[P];
// };

// type OptionalType = Partial<Product>;
// type RequiredType = Required<OptionalType>;
// type ReadonlyType = Readonly<RequiredType>;
// type readWriteType = MakeReadWrite<ReadonlyType>;

// let p: readWriteType = {
// 	name: "kayak",
// 	price: 275,
// };
// console.log(`Mapped type: ${p.name}, ${p.price}`);

// Mapping Specific Properties :-
// the index type query operator for a mapped type can be used to expressed generic type parameter,
// which can then be used to select the specific properties by name.

// type SelectProperties<T, K extends keyof T> = {
// 	[P in K]: T[K];
// };

// const p1: SelectProperties<Product, "name"> = { name: "kayak" };
// const p2: Pick<Product, "name"> = { name: "kayak" };
// const p3: Omit<Product, "price"> = { name: "kayak" };

// console.log(`Custom mapped type: ${p1.name}`);
// console.log(`Built-in mapped type (Pick): ${p1.name}`);
// console.log(`Built-in mapped type (Omit): ${p1.name}`);

// Combining Transformations into Single Mapping :-
// A single mapping can apply multiple changes to the properties.

// type CustomMapped<T, K extends keyof T> = {
// 	readonly [P in K]?: T[K]; // applying multiple changes to the prop in mapped type, while transforming it into readonly as well as making props optional?
// };

// type BuiltInMapped<T, K extends keyof T> = Readonly<Partial<Pick<T, K>>>;

// const p1: CustomMapped<Product, "name"> = { name: "kayak" };
// const p2: BuiltInMapped<Product, "name" | "price"> = {
// 	name: "lifeJacket",
// 	price: 48.95,
// };

// console.log(`Custom mapped type: ${p1.name}`);
// console.log(`Built-in mapped type: ${p2.name}, ${p2.price}`);

// Creating Types With Type Mapping :-
// the final and the interesting feature provided by the type mapping is that it can create new types,
// rather transforming the existing

// type CustomMapped<K extends keyof any, T> = {
// 	[P in K]: T;
// };

// const p1: CustomMapped<"name" | "city", string> = {
// 	name: "Bob",
// 	city: "London",
// };

// const p2: Record<"name" | "city", string> = {
// 	name: "Alice",
// 	city: "Paris",
// };

// console.log(`Custom mapped type: ${p1.name}, ${p1.city}`);
// console.log(`Built-in mapped type: ${p2.name}, ${p2.city}`);

// Using Conditional Types :-
// Conditional types are expression containing generic type parameter, that evaluates to select new
// type.

// condition expressions expressions have generic type parameter and ternary expressions that selects
// a result type
//         generic type parameter       // ternary expression
// type resultType<T extends boolean> = T extends true ? string : number;

// let firstVal: resultType<true> = "string value";
// let secondVal: resultType<false> = 2;
// let thirdVal: resultType<false> = "string value";

// A conditional type is a placeholder for one of his result types, which is'nt selected untill the
// generic type parameter has been used, which allows the expression to be evaluated using one of its
// result type selected.

// Nesting Conditional Types :-
// more complex combination of types can be described by nesting conditional types.
// A conditional type's result can be another conditional type, and the compiler will
// follow the chain of expressions until it reaches a type that is not a conditional type.

// type references = "London" | "Bob" | "Rahul" | "kayak";

// type nestedType<T extends references> = T extends "London"
// 	? City
// 	: T extends "Bob"
// 	? Person
// 	: Product;

// const firstVal: nestedType<"London"> = new City("London", 2_0000000);
// const secondVal: nestedType<"Bob"> = new Person("Bob", "London");
// const thirdVal: nestedType<"kayak"> = new Product("Kayak", 275);

// custom nested type :-

// type nestedType<T extends references> = T extends "London"
// 	? City
// 	: T extends "Bob"
// 	? Person
// 	: T extends "kayak"
// 	? Product
// 	: Employee;

// const firstVal: nestedType<"London"> = new City("London", 2_0000000);
// const secondVal: nestedType<"Bob"> = new Person("Bob", "London");
// const thirdVal: nestedType<"kayak"> = new Product("Kayak", 275);
// const fourthVal: nestedType<"Rahul"> = new Employee("Rahul", "Sales");
// The type 'nestedType<T>' is a nested Conditonal type to select between four result types,
// based on the generic type parameter.

// Using Conditional Types in Generic Class (method) :-

// Conditional types can used to express the relationship functions or methods parameters and their
// // result types.This is more concise alternative to functions type overloading.
// type resultType<T extends boolean> = T extends true ? string : number;

// class Collection<T> {
// 	private items: T[];

// 	constructor(...initialitems: T[]) {
// 		this.items = initialitems || [];
// 	}

// 	// total(propName: keyof T, format: true): string;
// 	// total(propName: keyof T, format: false): number;
// 	total<P extends keyof T, U extends boolean>(
// 		propName: P,
// 		format: U
// 	): resultType<U> {
// 		let totalValue = this.items.reduce((t, curr) => {
// 			return (t += isNaN(Number(curr[propName]))
// 				? 0
// 				: Number(curr[propName]));
// 		}, 0);

// 		return format ? `$${totalValue.toFixed(2)}` : (totalValue as any);
// 	}
// }

// let products = [
// 	new Product("Running Shoes", 100),
// 	new Product("Hat", 25),
// 	new Product("Kayak", 275),
// ];

// let dataCollection = new Collection(...products);

// let firstVal: string = dataCollection.total("price", true);
// console.log(`Formated Value: ${firstVal}`);

// let secondVal: number = dataCollection.total("price", false);
// console.log(`Unformated Value: ${secondVal}`);

// Using Conditional Types with Unions :-
// Conditional types can be used to filter out union types, allowing types to be selected
// or excluded from the set of union types easily.

// type Filter<T, U> = T extends U ? never : T; // resolved type: never | boolean

// let secondVal: Filter<string | boolean, string> = true;

// // never type does'nt make any sense in the union so, typescript excludes it by default.
// // that we uses never type to be selected in the union against those types we wants to
// // excludes.

// let secondValExample: never | boolean = true;
// // both of the above variable are resolved to boolean are partially same.If we talk about the
// // Fiter type, to make a conditional type that fiter out types from union we can create two generic
// // type parameter , the first one represents the union type that is going to be filter out, the second
// // represents the it

// // we can also exclude multiple types from the set of the union type by simply passing multiple type as
// // union, that we wants to get exclude from the union type.

// type UnionType = string | boolean | number;

// let thirdVal: Filter<UnionType, string> = 13;

// // problem what if we want to exclude multiple types from the set of union,
// // we can pass muliple set of types as union including all the types we wants
// // to exclude from the set of union. Like this :
// let fourthVal: Filter<UnionType, string | number> = true;

// Using Conditional Types with Union Types :-
// Conditional can be used to filter union type,allowing types to selected or
// excluded from the set of union types easily.

// type Filter<T, U> = T extends U ? never : T;

// function filterArray<T, U>(
// 	data: T[],
// 	predicate: (item) => item is U
// ): Filter<T, U>[] {
// 	return data.filter((item) => !predicate(item)) as any;
// }

// let dataArray = [
// 	new Product("Kayak", 275),
// 	new Person("Bob", "London"),
// 	new Product("Lifejacket", 27.5),
// ];

// function isProduct(item): item is Product {
// 	return item instanceof Product;
// }
// let filteredArray = filterArray(dataArray, isProduct);

// filteredArray.forEach((item) => {
// 	console.log(`Person: ${item.name}, ${item.city}`);
// });

// Build In Destributive Conditional Types :-
// Exclude -> this type excludes the given type from the union type
// Extract -> this type extracts(selects) the given type from the union type
// NonNullable -> this type removes null and undefined from the union type

// no need we can use the built in destributive conditional type
// extract which is equivalent to the this custom destributive conditional type
// type Filter<T, U> = T extends U ? never : T;

// function filterArray<T, U>(
// 	data: T[],
// 	predicate: (item) => item is U
// ): Exclude<T, U>[] {
// 	return data.filter((item) => !predicate(item)) as any;
// }

// let dataArray = [
// 	new Product("Kayak", 275),
// 	new Person("Bob", "London"),
// 	new Product("Lifejacket", 27.5),
// ];

// function isProduct(item): item is Product {
// 	return item instanceof Product;
// }
// let filteredArray = filterArray(dataArray, isProduct);

// filteredArray.forEach((item) => {
// 	console.log(`Person: ${item.name}, ${item.city}`);
// });

// type Union = string | number | null;

// let a: Extract<Union, string> = "String Value";
// let b: Exclude<Union, null | number> = "String Value";
// let c: NonNullable<Union> = 100;
// c = "String Value";
// c = null;

// Using Conditional Types with Type Mapping :-
//  conditional types can be combined with type mappings, allowing different transformations
// to be applied to the properties in a type, which can provide greater flexibility than using
// either feature alone.

// type changeProps<T, U, V> = {
// 	[P in keyof T]: T[P] extends U ? V : T[P];
// };

// type modifiedProduct = changeProps<Product, number, string>;

// function convertProduct(p: Product): modifiedProduct {
// 	return { name: p.name, price: `$${p.price.toFixed(2)}` };
// }

// let kayak = convertProduct(new Product("Kayak", 275));
// console.log(`Modified Product: ${kayak.name}, ${kayak.price}`);

// Identifying Properties of the Specific Type :-

// A common requirement is to limit generic type parameter so that it can only be used
// to specify the properties that has a specific type.For example, the Collection<T> class
// in the listing define a total method that accepts a propertyName that should be
// restricted to number properties.This type of restriction can be achieved by
// combining the features described in the previous sections.

// type UnionOfTypeNames<T, U> = {
// 	[P in keyof T]: T[P] extends U ? P : never;
// };

// // type mappedType = {
// //     name: never,
// //     price: "price"
// // }

// type PropertiesOfType<T, U> = UnionOfTypeNames<T, U>[keyof T]; // never | "price" = "price"

// function total<T, P extends PropertiesOfType<T, number>>(
// 	data: T[],
// 	propertyName: P
// ): number {
// 	return data.reduce((t, curr) => (t += curr[propertyName] as number), 0);
// }

// let products = [new Product("Kayak", 275), new Product("Lifejacket", 48.95)];
// console.log(`Total: ${total(products, "price")}`);

// type PropertiesOfType<T, U> = {
// 	// using type mapping to check each prop and condtional type to
// 	// deferentiate between the properties of the specific type
// 	// if the prop is of the specific type then we assigned it's own
// 	// name as it type, otherwise never
// 	[P in keyof T]: T[P] extends U ? P : never;
// }[keyof T]; // then we applied index accessed opertor to get the union of prop types in union.

// function total<T, P extends PropertiesOfType<T, number>>(
// 	data: T[],
// 	propertyName: P
// ): number {
// 	return data.reduce((t, curr) => (t += curr[propertyName] as number), 0);
// }

// let products = [new Product("Kayak", 275), new Product("Lifejacket", 48.95)];
// console.log(`Total: ${total(products, "price")}`);

// type PropertiesOfType<T, U> = {
// 	[P in keyof T]: T[P] extends U ? P : never;
// }[keyof T];

// function total<T, P extends PropertiesOfType<T, number>>(
// 	data: T[],
// 	propertyName: P
// ) {
// 	return data.reduce((t, curr) => (t += curr[propertyName] as number), 0);
// }

// const products = [new Product("Kayaka", 275), new Product("Lifejacket", 25)];

// console.log(`Total: $${total(products, "price").toFixed(2)}`);

// Infering Additional Types In Conditions :-
// there is a tension between the need to accept the wide range of types through generic type parameter
// and the need to know the details of those types.

/*examples :-
type targetKeys<T> = T extends (infer U)[] ? keyof U : keyof T;
infer

type Unpack<T> = T extends Array<infer U> ? U : T; 
type Unpack2<T> = T extends (infer U)[] ? U : T;

type numberArray = Array<number>;

// type Unpacked1 = Unpack<string>;
// let unpackedVar1: Unpacked1 = "string value"

type Unpacked1 = Unpack<numberArray>; // number
let unpackedVar1: Unpacked1 = 4;

type Unpacked2 = Unpack2<numberArray>; // number
let unpackedVar2: Unpacked2 = 4;*/

// function getValue<T, P extends keyof T>(data: T, propName: P): T[P] {
// 	if (Array.isArray(data)) {
// 		return data[0][propName];
// 	} else {
// 		return data[propName];
// 	}
// }

// const products = [new Product("Kayaka", 275), new Product("Lifejacket", 25)];

// console.log(`Array Value: ${getValue(products, "price")}`);
// console.log(`Single Value: ${getValue(products[0], "price")}`);

// the 'propName' parameter is constrained using keyof T, which the problem when an array
// is used because keyof returns the union of property names defined JavaScript Array Object and
// not the type of the elements it contains.

// TypeScript 'infer' keyword can be used to infer types that are not explicitly expressed in
// the parameters of the conditional types.For example, I can ask compiler to infer the type of
// objects in an array;

//type TargetKeys<T> = T extends Array<infer U> ? keyof U : keyof T;
// type TargetKeys<T> = T extends (infer U)[] ? keyof U : keyof T;

// function getValue<T, P extends TargetKeys<T>>(data: T, propName: P): T[P] {
// 	if (Array.isArray(data)) {
// 		return data[0][propName];
// 	} else {
// 		return data[propName];
// 	}
// }

// const products = [new Product("Kayaka", 275), new Product("Lifejacket", 25)];

// console.log(`Array Value: ${getValue(products, "price")}`);
// console.log(`Single Value: ${getValue(products[0], "price")}`);

// Infering Types of Function :-
// Compiler can also infer types in generic types that accepts an function.

//										string   string
// type Result<T> = T extends (i: any) => infer R ? R : never;

// function processArray<T, Func extends (i: T) => any>(
// 	data: T[],
// 	func: Func
// ): Result<Func>[] /* string[] */ {
// 	return data.map((item) => func(item));
// }

// // let selectNames = (p: Product) => p.price;
// let selectNames = (p: Product) => p.name; // string

// const products = [new Product("Kayaka", 275), new Product("Lifejacket", 25)];

// const names: string[] = processArray(products, selectNames);

// names.forEach((name) => {
// 	console.log(`Name: ${name}`);
// });
// Result<T> conditional type uses 'infer' keyword to obtain result type of an
// function that defines a parameter and produces any result.The use of type inference
// allows a function that processes on a specific type to be used while ensuring that the
// result of the processArray function is of specific type, based on the result of the function
// provided for func parameter.

// Built-in Conditional Types Inferences :-

// * Parameters<T> -> this conditional type selects the types of each func params, expressed as a tuple
let parameter: Parameters<(n: number, s: string) => void> = [1, "string value"];

// * ReturnType<T> -> this conditional type returns function result type, equivalent to custom Result<T>

// type Return <T> = T extends (i: any) => infer R ? R : never;
// function processArray<T, Func extends (i: T) => any>(
// 	data: T[],
// 	func: Func
// ): ReturnType<Func>[] {
// 	return data.map((item) => func(item));
// }

// let selectNames = (p: Product) => p.name;

// const products = [new Product("Kayaka", 275), new Product("Lifejacket", 25)];

// const names: string[] = processArray(products, selectNames);

// names.forEach((name) => {
// 	console.log(`Name: ${name}`);
// });

// ConstructorParameters<T> -> this conditional type selects the types of each params in constructor, expressed as a tuple.
// InstanceType<T> -> this conditional type returns the result type of constructor function.

// The ConstructorParameters<T> and InstanceType<T> conditional types operates on constructor functions
// and are most usefull when describing the types of functions that creates objects whose type is specified
// as generic type parameter.

function makeObject<T extends new (...arg: any) => any>(
	constructor: T,
	...args: ConstructorParameters<T>
): InstanceType<T> {
	return new constructor(...(args as any[]));
}

let prod: Product = makeObject(Product, "Kayak", 275);
let city: City = makeObject(City, "London", 20_0000);

[prod, city].forEach((item) => console.log(`Name: ${item.name}`));

// the makeObject function creates objects from a classes without any advanced knowledge of which class
// is required.The ConstructorParameters<T> and InstanceType<T> conditional types infers the type for the
// parameters and the result for the constructor of class provided as the first generic type parameter,
// ensuring that the makeObject function receives correct types for creating an object and whose type is
// accurately reflects the type of the object that is created.
