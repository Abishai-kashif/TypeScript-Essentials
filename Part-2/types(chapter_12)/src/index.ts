// import { Employee, City, Person, Product } from "./dataTypes.js";

// Understanding the problem solved by generic types :-

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// [...people, ...products].forEach((item) => {
// 	console.log(`Item: ${item.name}`);
// });

// class PeopleCollection {
// 	private items: Person[] = [];

// 	constructor(initialItems: Person[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: Person) {
// 		this.items.push(newItem);
// 	}

// 	getNames(): string[] {
// 		return this.items.map((item) => item.name);
// 	}

// 	getItem(index: number): Person {
// 		return this.items[index];
// 	}
// }

// let peopleData = new PeopleCollection(people);

// console.log(peopleData.getNames().join(", "));
// let firstPerson = peopleData.getItem(0);
// console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);

// what if i want the same set of operations on other types ?
// one way, I can duplicate the code, this is easy, but it makes code
// really bad & classes quickly become difficult to manage
// another way is two take advantage of the TS union feature to add
// support for other type

// Adding support for another type :-

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// [...people, ...products].forEach((item) => {
// 	console.log(`Item: ${item.name}`);
// });

// type dataType = Person | Product;

// class PeopleCollection {
// 	private items: dataType[] = [];

// 	constructor(initialItems: dataType[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: dataType) {
// 		this.items.push(newItem);
// 	}

// 	getNames(): string[] {
// 		return this.items.map((item) => item.name);
// 	}

// 	getItem(index: number): dataType {
// 		return this.items[index];
// 	}
// }

// let peopleData = new PeopleCollection(people);

// console.log(peopleData.getNames().join(", "));
// let firstPerson = peopleData.getItem(0);

// if (firstPerson instanceof Person) {
// 	console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);
// }

// I could use infaces, abstract classes, or function type overides
// but the support for wider range of types requires some form of
// narrowing, to get back to the specific type.Other problem is
// that the 'PeopleCollection' class can accept objects of both
// Person and Product types.What I wanted was support for either
// Person or Product objects, but not both.

// Creating Generic Classes :-

// what is generic class ?
// A generic class is a class with generic type parameter, which is
// the placeholder for the type that is specified when the class is
// used to create new object.

// what does the generic type Parameter exactly do?
// Generic type parameter allows classes to be writtern to operate on
// a specific type without what that type will be in advance.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// // type dataType = Person | Product;

// class DataCollection<T> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: T) {
// 		this.items.push(newItem);
// 	}

// 	// getNames(): string[] {
// 	// 	return this.items.map((item) => item.name);
// 	// }

// 	getItem(index: number): T {
// 		return this.items[index];
// 	}
// }

// // generic type parameter is resolved to a specific type using
// // generic type argument when an instance of generic class is created
// // type argument uses angle brackets, and the argument in the example
// // specifies the Person class.
// //  This statement creates a DataCollection<T> object where the type parameter T will
// // be Person.The compiler enforces TypeScript type rules using Person
// // where it encounter T,typescript keep track  of type argument used
// // to create the object.and no type narrowing is needed.
// let peopleData = new DataCollection<Person>(people);

// // console.log(peopleData.getNames().join(", "));
// let firstPerson = peopleData.getItem(0);

// // if (firstPerson instanceof Person) {
// console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);
// //}

// Using different generic type argument :-
// the value of the generic type argument affects only one object,
// and different types arguments can be used for each use of new keyword,
// producing a class that works with different types.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// class DataCollection<T> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: T) {
// 		this.items.push(newItem);
// 	}

// 	// getNames(): string[] {
// 	//     return this.items.map((item) => item.name);
// 	// }

// 	getItem(index: number): T {
// 		return this.items[index];
// 	}
// }

// let peopleData = new DataCollection<Person>(people);
// let firstPerson = peopleData.getItem(0);
// console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);

// // the new statement creates an object using Product for the generic type argument.
// // TS keeps track of which type has been specified for each obj and ensures that only
// // that type can be used.
// let productData = new DataCollection<Product>(products);
// let firstProduct = productData.getItem(0);
// console.log(`First product: ${firstProduct.name}, ${firstProduct.price}`);

// Constraining Generic Type Parameters Values :-

// By default, any type can be used as a generic type argument,means it wont let me access the name property
// without some kind of type narrowing.
// I can do narrowing inside getNames method, but the more elegant aproach is to restrict the range of types
// that can be used as the value for generic type parameter so that the class only be instantiate with type
// that defines features that generic class relies on.
// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// // extends keyword is used after type parameters name to specify a constraint,
// class DataCollection<T extends Person | Product> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: T) {
// 		this.items.push(newItem);
// 	}

// 	getNames(): string[] {
// 		return this.items.map((item) => item.name);
// 	}

// 	getItem(index: number): T {
// 		return this.items[index];
// 	}
// }

// let peopleData = new DataCollection<Person>(people);
// let firstPerson = peopleData.getItem(0);
// console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);
// console.log(`Persons: ${peopleData.getNames().join(", ")}`);

// let productData = new DataCollection<Product>(products);
// let firstProduct = productData.getItem(0);
// console.log(`First product: ${firstProduct.name}, ${firstProduct.price}`);
// console.log(`Products: ${productData.getNames().join(", ")}`);

// the change in the listing can be though as of creating a two level of restriction on the 'DataCollection<T>' class:
// 1. applied when the new Object is created.
// 2. applied when the object is used.

// The first restriction constrains (limits) the types that can be used as generic type argument when creating a new
// object.So that the only type that can be assigned is Person | Product can be used as value for generic type parameter.

// The second restriction applies the value of generic type parameter when the object is used.

// Constraing Generic Types Using Shapes :-

// using union to constrain(limit) generic type parameter is usedfull, but union must be extended each time a new type is required
// an alternative aproach is to use a shape to constrain the generic type parameter which allow only properties that a
// generic class relies on to be described.
// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];

// class DataCollection<T extends { name: string }> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	add(newItem: T) {
// 		this.items.push(newItem);
// 	}

// 	getNames(): string[] {
// 		return this.items.map((item) => item.name);
// 	}

// 	getItem(index: number): T {
// 		return this.items[index];
// 	}
// }

// let peopleData = new DataCollection<Person>(people);
// let firstPerson = peopleData.getItem(0);
// console.log(`First person: ${firstPerson.name}, ${firstPerson.city}`);
// console.log(`Persons: ${peopleData.getNames().join(", ")}\n`);

// let productData = new DataCollection<Product>(products);
// let firstProduct = productData.getItem(0);
// console.log(`First product: ${firstProduct.name}, ${firstProduct.price}`);
// console.log(`Products: ${productData.getNames().join(", ")}\n`);

// let cityData = new DataCollection<City>(cities);
// console.log(`Cities: ${cityData.getNames().join(", ")}\n`);

// Defining Multiple Type Parameters :-
// A class can define multiple type parameters

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];

// class DataCollection<T extends Person | Product, U> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	// the second generic type parameter U is used to define the type of first agument of collate method
// 	collate(targetData: U[], itemProp: string, targetProp: string): (T & U)[] {
// 		let result = [];

// 		this.items.forEach((item) => {
// 			let match = targetData.find(
// 				(d) => d[targetProp] === item[itemProp]
// 			);

// 			if (match !== undefined) {
// 				result.push({ ...match, ...item });
// 			}
// 		});

// 		return result;
// 	}
// }

// let peopleData = new DataCollection<Person, City>(people);

// peopleData.collate(cities, "city", "name").forEach((c) => {
// 	console.log(`${c.name}, ${c.city}, ${c.population}`);
// });

// Applying a Type Parameter to a Method :-
// the second parameter in the listing is'nt as flexible as it could be
// it requires the data type used by the collate method to be specied
// when the DataCollection object is created.

// when type parameter is used by only one method, the type parameter can be moved from the
// class declaration and applied directly to the method,allowing different types to be each
// time the method is invoked.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T extends Person | Product> {
// 	private items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	collate<U>(
// 		targetData: U[],
// 		itemProp: string,
// 		targetProp: string
// 	): (T & U)[] {
// 		let result = [];

// 		this.items.forEach((item) => {
// 			let match = targetData.find(
// 				(d) => d[targetProp] === item[itemProp]
// 			);

// 			if (match !== undefined) {
// 				result.push({ ...match, ...item });
// 			}
// 		});

// 		return result;
// 	}
// }

// let peopleData = new DataCollection<Person>(people);

// let collatedData = peopleData.collate<City>(cities, "city", "name");
// collatedData.forEach((c) => {
// 	console.log(`${c.name}, ${c.city}, ${c.population}`);
// });

// let empData = peopleData.collate<Employee>(employees, "name", "name");

// empData.forEach((c) => {
// 	console.log(`${c.name}, ${c.city}, ${c.role}`);
// });

// the methods type parameter allows the collate method to be invoked using City objects
// and then invoked again using Employee objects.

// Extending the Generic Class :-

//  A generic class can be extended, and the subclasses used to choose to deal
// with the generic type parameter in several ways.

// 1. Adding Extra Features to the Existing Generic Type Parameter:-
// the first aproach is to simply add features to those defined by
// the superclass using the same generic types.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T extends { name: string }> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	collate<U>(
// 		targetData: U[],
// 		itemProp: string,
// 		targetProp: string
// 	): (T & U)[] {
// 		let result = [];

// 		this.items.forEach((item) => {
// 			let match = targetData.find(
// 				(d) => d[targetProp] === item[itemProp]
// 			);

// 			if (match !== undefined) {
// 				result.push({ ...match, ...item });
// 			}
// 		});

// 		return result;
// 	}
// }

// class SearchableCollection<
// 	T extends { name: string }
// > extends DataCollection<T> {
// 	constructor(initialItems: T[]) {
// 		super(initialItems);
// 	}

// 	find(name: string): T | undefined {
// 		return this.items.find((item) => item.name === name);
// 	}
// }

// const peopleData = new SearchableCollection<Person>(people);
// const foundPerson = peopleData.find("Bob Smith");

// if (foundPerson !== undefined) {
// 	console.log(`Person: ${foundPerson.name}, ${foundPerson.city}`);
// }

// the type parameter defined by the searchableCollection<T> must be compatible with the
// type parameter of the superclass.So I have used the same shape type to specifies type
// that defined a name propertu.

// 2. Fixing the Generic Type Parameter:-
// Some Classes are need to define functionality that are only available using subset of types
// supported by the superclass.In these situations, a subclass can fix the type of the super-
// // class's type parameter, such that the subclasses are not generic class.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T extends { name: string }> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	collate<U>(
// 		targetData: U[],
// 		itemProp: string,
// 		targetProp: string
// 	): (T & U)[] {
// 		let result = [];

// 		this.items.forEach((item) => {
// 			let match = targetData.find(
// 				(d) => d[targetProp] === item[itemProp]
// 			);

// 			if (match !== undefined) {
// 				result.push({ ...match, ...item });
// 			}
// 		});

// 		return result;
// 	}
// }

// // in these situations a subclass can fix the type of the superclass type parameter,
// // such classes are not generic classes.
// class SearchableCollection extends DataCollection<Employee> {
// 	constructor(initialItems: Employee[]) {
// 		super(initialItems);
// 	}

// 	find(searchTerm: string): Employee[] {
// 		// fucntionallity that is only available using a subset of the type supported
// 		// superclass
// 		return this.items.filter((item) => {
// 			return searchTerm === item.name || searchTerm === item.role;
// 		});
// 	}
// }

// const employeeData = new SearchableCollection(employees);
// employeeData.find("Sales").forEach((e) => {
// 	console.log(`Employee: ${e.name}, ${e.role}`);
// });

// the SearchableCollection extends the DataCollection<Employee>, which fixed the generic type parameter
// so that SearchableCollection can deal only with the Employee objects.

// Restricting Generic Type Parameter:-
// The third approach strikes a balance between previous two example, providing a generic type parameter
// but restricting it to specific types.This allows functionalities that can depend on the feature of
// particular classes without fixing the type Parameter completely.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T extends { name: string }> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	collate<U>(
// 		targetData: U[],
// 		itemProp: string,
// 		targetProp: string
// 	): (T & U)[] {
// 		let result = [];

// 		this.items.forEach((item) => {
// 			let match = targetData.find(
// 				(d) => d[targetProp] === item[itemProp]
// 			);

// 			if (match !== undefined) {
// 				result.push({ ...match, ...item });
// 			}
// 		});

// 		return result;
// 	}
// }

// class SearchableCollection<
// 	T extends Employee | Person
// > extends DataCollection<T> {
// 	constructor(initialItems: T[]) {
// 		super(initialItems);
// 	}

// 	find(searchTerm: string): T[] {
// 		return this.items.filter((item) => {
// 			if (item instanceof Employee) {
// 				return searchTerm === item.name || searchTerm === item.role;
// 			} else if (item instanceof Person) {
// 				return searchTerm === item.name || searchTerm === item.city;
// 			}
// 		});
// 	}
// }

// const employeeData = new SearchableCollection<Employee>(employees);
// employeeData.find("Sales").forEach((e) => {
// 	console.log(`Employee: ${e.name}, ${e.role}`);
// });

// Type Guarding Generic Types :-

// the 'SearchableCollection<T>' in above listing uses 'instanceOf' keyword to identify
// Person and Employee objects.This because the restriction applied to type parameter which
// tells the compiler that there is only two or small number of type to deals with.
// For classes with type parameter that is not restricted, narrowing to a specific type can
// be difficult as shown below.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	// class introduces filter method.
// 	filter<V extends T>(): V[] {
// 		return this.items.filter((item) => item instanceof V) as V[];
// 	}
// }

// // created object of DataCollection<Person | Product> to mixed Data of Person & Product objects
// let mixedData = new DataCollection<Person | Product>([...people, ...products]);

// // filter method is used to filter out Products object from the mixedData data.
// let filteredProducts = mixedData.filter<Product>();
// filteredProducts.forEach((p) => {
// 	console.log(`${p.name}, ${p.price}`);
// });

// The code provide Error:
// because no JavaScript feature is equivalent to generic types, so they are removed from TypeScript
// during the compillation process,which means that there is no information is available at runtime
// to use generic types with intanceOf keyword.
// In situations where you need to identify objects by type, generics type are not helpfull and
// predicate function must be use.listing adds a parameter to filter method that accepts a  type
//predicate function, which is then used to find the object of the specific type.

// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	// class introduces filter method.
// 	filter<V extends T>(predicate: (target) => target is V): V[] {
// 		return this.items.filter((item) => predicate(item)) as V[];
// 	}
// }

// // created object of DataCollection<Person | Product> to mixed Data of Person & Product objects
// let mixedData = new DataCollection<Person | Product>([...people, ...products]);

// // filter method is used to filter out Products object from the mixedData data.

// function isProduct(target): target is Product {
// 	return target instanceof Product;
// }
// let filteredProducts = mixedData.filter<Product>(isProduct);
// filteredProducts.forEach((p) => {
// 	console.log(`${p.name}, ${p.price}`);
// });

// Defining Static Methods on generic Class :-

// only instance properties and methods have generic type, which can be different from each object
// static methods can define their own generic type parameter.
// The type parameter defined by the static method is seperate from those defined by the class
// for by it's instance properties and methods.
// let people = [
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York"),
// ];
// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];
// let cities = [new City("London", 1000000), new City("Paris", 800000)];
// let employees = [
// 	new Employee("Bob Smith", "Sales"),
// 	new Employee("Alice Jones", "Sales"),
// ];

// class DataCollection<T> {
// 	protected items: T[] = [];

// 	constructor(initialItems: T[]) {
// 		this.items.push(...initialItems);
// 	}

// 	filter<V extends T>(predicate: (target) => target is V): V[] {
// 		return this.items.filter((item) => predicate(item)) as V[];
// 	}

// 	static reverse<ArrayType>(items: ArrayType[]): ArrayType[] {
// 		return items.reverse();
// 	}
// }

// let mixedData = new DataCollection<Person | Product>([...people, ...products]);

// function isProduct(target): target is Product {
// 	return target instanceof Product;
// }
// let filteredProducts = mixedData.filter<Product>(isProduct);
// filteredProducts.forEach((p) => {
// 	console.log(`${p.name}, ${p.price}`);
// });

// let reversedCities = DataCollection.reverse<City>(cities);
// reversedCities.forEach((city) => {
// 	console.log(`${city.name}, ${city.population}`);
// });

// Defining Generic Interface :-

// Interfaces can be defined with generic type parameters, allowing functionality
// to be defined without specifying individual types.

// type ShapeType = {name: string}
// interface Collection<T extends ShapeType>{
// 	add(...newItem: T[]): void;
// 	get(name: string): T;
// 	count: number;
// }

// An interface with generic type parameter describe a set of abstract operations
// but did'nt specify the type they can be performed on, leaving specific types
// to be selected by extended(derived) interface or implemented class.

// Extending Generic Interfaces :-

// generic interfaces can be extended just like regular interfaces.
// and the options for dealing with the type parameter are same as
// when extending the generic class.

// type ShapeType = {name: string}

// interface Collection<T extends ShapeType>{
// 	add(...newItem: T[]): void;
// 	get(name: string): T;
// 	count: number;
// }

// interface searchableCollection<T extends ShapeType> extends Collection<T> {
// 	find(name: string): T | undefined;
// }

// interface ProductCollection extends Collection<Product> {
// 	pricePrices(name: string): number;
// }

// interface PeopleCollection<T extends Person | Employee> extends Collection<T> {
// 	getNames(): string[];
// }

// Implementing Generic Interfaces :-
// when class implements a generic interface, it must implement all the prooperties & methods
// defined in the interface.But, it has some options to deal with type parameters.Some of these
// options are similar to those of extending the generic classes or interfaces.

// passing on the generic type parameter :-
// the simplest way to implement the interface props & methods without chaning
// changing the type parameter, creating a generic class that that directly
// implement the interface.
// type ShapeType = { name: string };

// interface Collection<T extends ShapeType> {
// 	add(...newItem: T[]): void;
// 	get(name: string): T;
// 	count: number;
// }

// class ArrayCollection<DataType extends ShapeType>
// 	implements Collection<DataType>
// {
// 	private items: DataType[] = [];

// 	add(...newItem: DataType[]): void {
// 		this.items.push(...newItem);
// 	}

// 	get(name: string): DataType {
// 		return this.items.find((item) => item.name === name);
// 	}

// 	get count(): number {
// 		return this.items.length;
// 	}
// }

// let PeopleCollection: Collection<Person> = new ArrayCollection<Person>();
// PeopleCollection.add(
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York")
// );

// console.log(`Collection size: ${PeopleCollection.count}`);

// the ArrayCollection<DataType> class requires type argument when instantiating and can be
// operated on through the Collection<DataType> interface.

/// the type argument resolves the generic type for the class and the interface it implements
// so that the ArrayCollection<Person> can be operated on through the Collection<Person> interface.

// Creating an Abstract Interface Implementation :-

// An Abstract Class can provide partial implementation of the interface, which can be completed
// by the subclasses.the Abstract class has the same set of options for dealing with the type
// parameter as the regular classes: pass it on to subclasses unchanged, apply further restriction
//, or fix specific type.

// type ShapeType = { name: string };

// interface Collection<T extends ShapeType> {
// 	add(...newItem: T[]): void;
// 	get(name: string): T;
// 	count: number;
// }

// abstract class ArrayCollection<T extends ShapeType> implements Collection<T> {
// 	protected items: T[] = [];

// 	add(...newItem: T[]): void {
// 		this.items.push(...newItem);
// 	}

// 	abstract get(searchTerm: string): T;

// 	get count(): number {
// 		return this.items.length;
// 	}
// }

// class ProductCollection extends ArrayCollection<Product> {
// 	get(searchTerm: string): Product {
// 		return this.items.find((item) => item.name === searchTerm);
// 	}
// }

// class PersonCollection extends ArrayCollection<Person> {
// 	get(searchTerm: string): Person {
// 		return this.items.find(
// 			(item) => item.name === searchTerm || item.city === searchTerm
// 		);
// 	}
// }

// let PeopleCollection: Collection<Person> = new PersonCollection();

// PeopleCollection.add(
// 	new Person("Bob Smith", "London"),
// 	new Person("Doris Peters", "New York")
// );

// let productCollection: Collection<Product> = new ProductCollection();

// productCollection.add(
// 	new Product("Running Shoes", 100),
// 	new Product("Hat", 25)
// );

// [PeopleCollection, PeopleCollection].forEach((c) =>
// 	console.log(`Size: ${c.count}`)
// );

//  ArrayCollection<T> class is an abstract class and provides the partial implementation of the
// Collection<T> interface, leaving subclasses to provide the get method.The ProductCollection and
// PersonCollection class extended the  ArrayCollection<T>, narrowing the generic type parameter to
// the specific type and providing the get method to use the properties of the type they operate on.

//==============================================================================================================================
//-------------------------------->> ADVANCED GENERIC TYPES <<--------------------------------------------------------
//==============================================================================================================================

import { City, Person, Product, Employee } from "./dataTypes.js";

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// type ShapeType = { name: string };

// class Collection<T extends ShapeType> {
// 	constructor(private items: T[] = []) {}

// 	add(...newItems: T[]): void {
// 		this.items.push(...newItems);
// 	}

// 	get(name: string) {
// 		return this.items.find((item) => item.name === name);
// 	}

// 	get count() {
// 		return this.items.length;
// 	}
// }

// let productCollection: Collection<Product> = new Collection(products);
// console.log(`There are ${productCollection.count} products`);

// let p = productCollection.get("Hat");
// console.log(`Product: ${p.name}, ${p.price}`);

// Using Generic Collection :-

// TS provides supports for JS collections with generic type parameter, allowing generic classes
// to collections safely

// using Set and Map collections with generic type parameters;

// let products = [new Product("Running Shoes", 100), new Product("Hat", 25)];

// type ShapeType = { name: string };

// class Collection<T extends ShapeType> {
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
// }

// let productCollection: Collection<Product> = new Collection(products);
// console.log(`There are ${productCollection.count} products`);

// let p = productCollection.get("Hat");
// console.log(`Product: ${p.name}, ${p.price}`);
