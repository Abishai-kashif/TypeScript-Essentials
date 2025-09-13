// function calculateTax(amount: number): number {
// 	return amount * 1.2;
// }

// console.log(`${100} = ${calculateTax(100)}`);
// console.log(`${"Hello"} = ${calculateTax("Hello")}`);
// console.log(`${true} = ${calculateTax(true)}`);

// function calculateTax(amount: any): any {
// 	return `$${(amount * 1.2).toFixed(2)}`;
// }

// let price = 100;
// let taxAmount = calculateTax(price);
// let halfShare = taxAmount / 2;

// console.log(`Price: ${price}`);

// console.log(`Full amount in tax: ${taxAmount}`);
// console.log(`Half Share: ${halfShare}`);

// function calculateTax(amount: any): any {
// 	return `$${(amount * 1.2).toFixed(2)}`;
// }

// let newResult: any = calculateTax(100);
// let myNumber: number = newResult;
// console.log(`Number Value: ${myNumber.toFixed(2)}`);

// Using Implicitly Defined any Type

// function calculateTax(amount): any {
// 	return `$${(amount * 1.2).toFixed(2)}`;
// }

// let price = 100;
// let taxAmount = calculateTax(price);
// let halfShare = taxAmount / 2;

// let personVal = calculateTax("Bob");

// console.log(`Price: ${price}`);
// console.log(`Full amount in tax: ${taxAmount}`);
// console.log(`Half Share: ${halfShare}`);
// console.log(`Person Value: ${personVal}`);

// Disabling Implicitly Defined any Type:

// to disable the implicitly defined any type,
// enable the noImplicitAny option in your tsconfig.json

// Using Union Types:

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// even though func returns only one type, it can be used with union
// let taxNumber: string | number = calculateTax(100, false);
// let taxString: string | number = calculateTax(100, true);

// Not works: coz union types are handled differently by the compiler
// variable of union type only access the property that's the individual type
// in it shares.

// console.log(`Tax Number: ${taxNumber.toFixed(2)}`);
// console.log(`Tax String: ${taxString.charAt(0)}`);

// works coz individual types in union type shared toString method
// console.log(`Shared method: ${taxNumber.toString()}`);

// Using Type Assertions:

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxNumber: number = calculateTax(100, false) as number;
// let taxString: string = calculateTax(100, true) as string;

// console.log(`Number Value: ${taxNumber.toFixed(2)}`);
// console.log(`String Value: ${taxString.charAt(0)}`);

// Asserting to an Unexpected Type:

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxNumber: number = calculateTax(100, false) as number;
// let taxString: string = calculateTax(100, true) as string;
// let taxBoolean: boolean = calculateTax(100, false) as boolean;

// console.log(`Number Value: ${taxNumber.toFixed(2)}`);
// console.log(`String Value: ${taxString.charAt(0)}`);

// forcefully asserting to an unexpected type :

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxNumber: number = calculateTax(100, false) as number;
// let taxString: string = calculateTax(100, true) as string;
// let taxBoolean: boolean = calculateTax(100, false) as any as boolean;

// console.log(`Number Value: ${taxNumber.toFixed(2)}`);
// console.log(`String Value: ${taxString.charAt(0)}`);
// console.log(`Boolean Value: ${taxBoolean}`);

// Using a Type Guard :

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxValue = calculateTax(100, false);

// using type guard statements to check if the value is of the specific type
// if (typeof taxValue === "number") {
// 	console.log(`Number Value: ${taxValue.toFixed(2)}`);
// } else if (typeof taxValue === "string") {
// 	console.log(`String Value: ${taxValue.charAt(0)}`);
// }

// type guard can be used without an convertional if-else statement

// using switch statements to check if the value is of the specific type
// switch (typeof taxValue) {
// 	case "number":
// 		console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 		break;
// 	case "string":
// 		console.log(`String Value: ${taxValue.charAt(0)}`);
// 		break;
//} // produces the same result as the if-else type guard

// Using never type :

// TypeSript provides the never type for the situation where our type guards have been
// dealt norrowing to all the possible types.

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxValue = calculateTax(100, false);

// switch (typeof taxValue) {
// 	case "number":
// 		console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 		break;
// 	case "string":
// 		console.log(`String Value: ${taxValue.charAt(0)}`);
// 		break;

// 	default:
// 		//something went wrong if I reach the default claus, and TypeScript provides
// 		// the never type to ensure I cant accidently use the value once type guards
// 		// have been used to exhaustively norrow a value to all of its possible types.
// 		let neverValue: never = taxValue;
// 		console.log(neverValue);
// }

// Using the unknown type :
// unknown is an safer alternative to any type, because value of any can be
// assigned to the variable all types which create gaps in our type checking.
// But the 'unknown' type is only assignable to the any type or itself,
// unless the type assertion or type guard is used.

// _

// Error because the 'unknown' type is not assignable to another without a type assertion.
// let myNumber: number = newResult;
// console.log(`Number value: ${myNumber.toFixed(2)}`);

// using type assertion to override the error(warning) and tells the compiler
// to assign the 'unknown' value as the 'number' type.

// function calculateTax(amount: number, format: boolean): string | number {
// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxValue = calculateTax(100, false);

// switch (typeof taxValue) {
// 	case "number":
// 		console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 		break;
// 	case "string":
// 		console.log(`String Value: ${taxValue.charAt(0)}`);
// 		break;

// 	default:
// 		let neverValue: never = taxValue;
// 		console.log(neverValue);
// }

// let newResult: unknown = calculateTax(200, false);

// let myNumber: number = newResult as number;
// console.log(`Number value: ${myNumber.toFixed(2)}`);

// unlike the other example, the 'unknown value is really a number, so the code does'nt generate a
// compile time error'

// Using nullable types :

// function calculateTax(amount: number, format: boolean): string | number | null {
// 	if (amount === 0) {
// 		return null;
// 	}

// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// let taxValue: string | number | null = calculateTax(0, false); // null

// switch (typeof taxValue) {
// 	case "number":
// 		console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 		break;
// 	case "string":
// 		console.log(`String Value: ${taxValue.charAt(0)}`);
// 		break;
// 	default:
// 		if (taxValue === null) {
// 			console.log(`The Value is null`);
// 		} else {
// 			let neverValue: never = taxValue;
// 			console.log(`The unexpected Value: ${neverValue}`);
// 		}
// }

// let newResult: unknown = calculateTax(200, false);

// let myNumber: number = newResult as number;
// console.log(`Number value: ${myNumber.toFixed(2)}`);

// Restricting nullable assignments :
// to restrict the assignment of a nullable value, we can enable
// the '''strictNullChecks''' compiler option in the tsconfig.json file

// Removing null from a union with an assertion :

// non-null assertion :
//		tells the compiler that the value is'nt null, which removes null from the
// union type and allows the intersection of the other types to be used.

// function calculateTax(amount: number, format: boolean): string | number | null {
// 	if (amount === 0) {
// 		return null;
// 	}

// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }

// // using non-null assertion:
// let taxValue: string | number = calculateTax(100, false)!;

// switch (typeof taxValue) {
// 	case "number":
// 		console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 		break;
// 	case "string":
// 		console.log(`String Value: ${taxValue.charAt(0)}`);
// 		break;
// 	default:
// 		if (taxValue === null) {
// 			console.log(`The Value is null`);
// 		} else {
// 			let neverValue: never = taxValue;
// 			console.log(`The unexpected Value: ${neverValue}`);
// 		}
// }

// Removing null from a union with type guard :
// 		an alternative aproach is to filter out null & undefined values using type guard

// function calculateTax(amount: number, format: boolean): string | number | null {
// 	if (amount === 0) {
// 		return null;
// 	}

// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }
// let taxValue: string | number | null = calculateTax(100, false);

// // filtering out null vals using type guard
// if (taxValue !== null) {
// 	// removes null from the union, coz compiler knows that if block is being executed then the
// 	// value is not null and rather can be string or number.
// 	let nonNullTaxValue: string | number = taxValue; // non-nullable union

// 	switch (typeof taxValue) {
// 		case "number":
// 			console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 			break;
// 		case "string":
// 			console.log(`String Value: ${taxValue.charAt(0)}`);
// 			break;
// 		default:
// 			if (taxValue === null) {
// 				console.log(`The Value is null`);
// 			} else {
// 				let neverValue: never = taxValue;
// 				console.log(`The unexpected Value: ${neverValue}`);
// 			}
// 	}
// } else {
// 	console.log(`The Value is not a string or a number`);
// }

// Using the Definite Assignment Assertion :

//  If the strictNullChecks option is enabled, the compiler will report an error if a vari
// able is used before it is assigned a value. This is a helpful feature, but there can be
// times where a value is assigned in a way that isn’t visible to the compiler. as show in the example

// function calculateTax(amount: number, format: boolean): string | number | null {
// 	if (amount === 0) {
// 		return null;
// 	}

// 	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
// }
// let taxValue: string | number | null;

// // the compiler is'nt able to determine the effect of eval func, and did'nt realize that it assigns
// // a value to the taxValue variable.
// eval("taxValue = calculateTax(100, false)");

// if (taxValue !== null) {
// 	let nonNullTaxValue: string | number = taxValue;

// 	switch (typeof taxValue) {
// 		case "number":
// 			console.log(`Number Value: ${taxValue.toFixed(2)}`);
// 			break;
// 		case "string":
// 			console.log(`String Value: ${taxValue.charAt(0)}`);
// 			break;
// 		default:
// 			if (taxValue === null) {
// 				console.log(`The Value is null`);
// 			} else {
// 				let neverValue: never = taxValue;
// 				console.log(`The unexpected Value: ${neverValue}`);
// 			}
// 	}
// } else {
// 	console.log(`The Value is not a string or a number`);
// }

// Definite Assignment Assertion :
// 		tells the compiler that the value will be assigned to the variable
// 		berfore that variable is used.
function calculateTax(amount: number, format: boolean): string | number | null {
	if (amount === 0) {
		return null;
	}

	return format ? `$${(amount * 1.2).toFixed(2)}` : amount * 1.2;
}
// Just as with the other assertions, you are responsible for ensuring that a value is
// assigned.
let taxValue!: string | number | null;

eval("taxValue = calculateTax(100, false)");

if (taxValue !== null) {
	let nonNullTaxValue: string | number = taxValue;

	switch (typeof taxValue) {
		case "number":
			console.log(`Number Value: ${taxValue.toFixed(2)}`);
			break;
		case "string":
			console.log(`String Value: ${taxValue.charAt(0)}`);
			break;
		default:
			if (taxValue === null) {
				console.log(`The Value is null`);
			} else {
				let neverValue: never = taxValue;
				console.log(`The unexpected Value: ${neverValue}`);
			}
	}
} else {
	console.log(`The Value is not a string or a number`);
}
