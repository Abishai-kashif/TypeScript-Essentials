import { time } from "./methodDecorator.js";
import { serialize } from "./classDecorator.js";
import { double } from "./fieldDecorator.js";
import { log } from "./accessorDecorator.js";
import { autolog } from "./autoAccessorDecorators.js";

// @serialize
export class Product {
	// @double
	// private taxRate: number = 20;
	constructor(public name: string, public price: number) {}

	@time({
		// replacement: () => "Hello, Decorator",
		time: true,
	})
	getDetails(): string {
		return `Name: ${this.name}, Price: $${this.getPrice()}`;
	}

	@time({
		label: "Product.getPrice",
		time: true,
	})
	getPrice(): number {
		return this.price * (1 + this.tax / 100);
	}

	// @log
	// get tax() {
	// 	return this.taxRate;
	// }

	// @log
	// set tax(newValue) {
	// 	this.taxRate = newValue;
	// }
	@autolog
	accessor tax: number = 20;
}

// Decorators works by replacing the feature to which they are applied.For method decorator,which
// means providing a JS runtime with a replacement that will be used instead of the one on which
// decorator is applied.The job for the 'time' decorator applied in the listing is to provide a
// replacement method for 'getDetails' method.

// the TS compiler has realized that the decorator does'nt produce suitable replacement for the
// 'getPrice' method
