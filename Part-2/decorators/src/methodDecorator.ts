// Defining a decorator function.[

//the basic structure of method decorator
// export function time(...args) {
// 	return function (): string {
// 		return "Hello, Decorator!";
// 	};
// }

// when the decorator is applied to the method, the 'time' function will be invoked
// and the function it returns will be used as the replacement.There are two functions
// in the listing : outer decorator function that defines the decorator, as the inner
// function that will be used as the replacement method.

// When the method decorator is invoked it is provided with two arguments.The first one is the
// original method on which the decorator has been applied, which allows the replacement method to
// invoke the original method.The second argument is an object that implements 'ClassMethodDecoratorContext'
// interface, and which provides helpful context about the method to which the decorator has been
//applied.

// These arguments allows the decorator function to build on the features of the original method
// without modifying it.

// method decorator with two arguments
// export function time(method: any, ctx: ClassMethodDecoratorContext) {
// 	const methodName = String(ctx.name); // I placed the statement outside of replacement method so that the conversion to string is only done once for each method on which the decorator is applied.

// 	// replacement method that invokes the original method provided as the first argument
// 	// the replacement method defines 'this', '...args' arguments that allows the replacement
// 	// method to invoke the original method, while preserving this context value and other args
// 	// that are passed to the original method

// 	return function (this: any, ...args: any[]) {
// 		const start = performance.now();
// 		console.log(`The ${methodName} method has started`);
// 		const result = method.call(this, ...args);
// 		const end = performance.now() - start;
// 		console.log(`The ${methodName} method took ${end.toFixed(2)} ms`);

// 		return result; // returning the result of original method to ensure the compatiblity with the original method
// 		// and now the decorator can be applied to any method.
// 	};
// }

// Using Specific Types in Decorator Function :-

// in listing we widely use the any type as type in decorator function because its
// makes it easier to write decorators that can be applied to all methods, Regardless
// of their classes, parameters type and result types.
// This approach is well-suited for decorators that invokes the original method.
// But different approach can be used if the decorator function requires some knowledge
// of the methods on which they will be applied(different approach is: we can add generic
// type parameter to the decorator).

// interface HasGetPrice {
// 	getPrice(): number;
// }

// export function time<This extends HasGetPrice, Args extends any[], Result>(
// 	method: (This, ...Args) => Result,
// 	ctx: ClassMethodDecoratorContext<This, (...Args) => Result>
// ) {
// 	const methodName = String(ctx.name);

// 	return function (this: This, ...args: Args): Result {
// 		const start = performance.now();
// 		console.log(`${methodName} started`);

// 		const result = method.call(this, ...args);

// 		const end = performance.now() - start;
// 		console.log(`${methodName} took ${end.toFixed(2)} ms`);

// 		return result;
// 	};
// }

// Method Decorators don't typically constraines the classes on which they are applied.
// and it is more common to define restriction that is more specific to method signature.

// interface HasGetPrice {
// 	getPrice(): number;
// }

// export function time<This, Args extends any[], Result extends string | number>(
// 	method: (This, Args) => Result,
// 	ctx: ClassMethodDecoratorContext<This, (This, Args) => Result>
// ) {
// 	const methodName = String(ctx.name);
// 	return function (this: This, ...args: Args): Result {
// 		const start = performance.now();
// 		console.log(`${methodName} has started`);
// 		const result = method.call(this, ...args);
// 		const end = performance.now() - start;
// 		console.log(`${methodName} took ${end.toFixed(2)} ms`);
// 		return result;
// 	};
// }

// Passing an Additional Argument to a Decorator :-

// Decorators can be created within a factory function, which receives an additional
// configuration argument when the decorator is applied.This allows the behavior of
// the decorator to be customized when there are applied to class features.

// export function time(label?: string) {
// 	// ---->   Factory Function
// 	return function <This, Args extends any[], Result extends string | number>( //----> Decorator Function
// 		method: (This, Args) => Result,
// 		ctx: ClassMethodDecoratorContext
// 	): (This, Args) => Result {
// 		// using the argument provided by the factory when the decorator is applied,
// 		// to customize the behavior decorator when it is applied to class features
// 		const methodName = label ?? String(ctx.name);

// 		return function (this: This, args: Args) {
// 			// ---------> Replacement Method
// 			const start = performance.now();
// 			console.log(`${methodName} has started`);
// 			const result = method.call(this, ...args);
// 			const end = performance.now() - start;
// 			console.log(`${methodName} took ${end.toFixed(2)} ms`);
// 			return result;
// 		};
// 	};
// }

// removing generic types for readibility :-

// Now there are three nested functions.The outer function is factory that is responsible to recieve optional
// string parameter and returns the original decorator function.The decorator funcion receives the og method
// and the context object and is responsible for returning the replacement method.

// export function time(label?: string) {
// 	// -----> Factory Function
// 	return function (method, ctx: ClassMethodDecoratorContext) {
// 		// ----> Decorator Function
// 		const methodName = label ?? String(ctx.name);

// 		return function (this: any /*, args: any[]*/) {
// 			// ------> Replacement Method
// 			const start = performance.now();
// 			console.log(`${methodName} has started`);
// 			const result = method.call(this /*...args*/);
// 			const end = performance.now() - start;
// 			console.log(`${methodName} took ${end.toFixed(2)} ms`);
// 			return result;
// 		};
// 	};
// }

// when the factory function function is used decorator must be applied with paranthesis, even if the value for
// the optional parameter is'nt provided.

// Using Common Technique for Factory Function :-

// Factory Functions can accept multiple arguments, but the common technique is to accept an object whose
// properties are used to configure the decorator,

// type Config = {
// 	label?: string;
// 	time?: boolean;
// 	replacement?: Function;
// };

// export function time(config?: Config) {
// 	return function (method, ctx: ClassMethodDecoratorContext) {
// 		const methodName = config?.label ?? String(ctx.name); // uses instead of the method name, if provided

// 		return function (this: any /*, args: any[]*/) {
// 			const start = performance.now();
// 			if (config?.time) {
// 				// controls whether the method execution is timed
// 				console.log(`${methodName} has started`);
// 			}

// 			let result;
// 			if (config?.replacement) {
// 				// can used to replace the og method entirely
// 				result = config.replacement.call(this /*,...args*/);
// 			} else {
// 				result = method.call(this /*,...args*/);
// 			}

// 			if (config?.time) {
// 				const end = performance.now() - start;
// 				console.log(`${methodName} took ${end.toFixed(2)} ms`);
// 			}
// 			return result;
// 		};
// 	};
// }

// Using An Initializer :-
// the context object provided to decorator defines a 'addInitializer' method, which is used to register(add)
// an initialization function.

// type Config = {
// 	label?: string;
// 	time?: boolean;
// 	replacement?: Function;
// };

// export function time(config?: Config) {
// 	return function (method, ctx: ClassMethodDecoratorContext) {
// 		let start;
// 		ctx.addInitializer(() => (start = performance.now()));
// 		const methodName = config?.label ?? String(ctx.name);

// 		return function (this: any /*, args: any[]*/) {
// 			const start = performance.now();
// 			if (config?.time) {
// 				console.log(`${methodName} has started`);
// 			}

// 			let result;
// 			if (config?.replacement) {
// 				result = config.replacement.call(this /*,...args*/);
// 			} else {
// 				result = method.call(this /*,...args*/);
// 			}

// 			if (config?.time) {
// 				const end = performance.now() - start;
// 				console.log(`${methodName} took ${end.toFixed(2)} ms`);
// 			}
// 			return result;
// 		};
// 	};
// }

// The initializer function is passed to the context objects 'addInitializer' method and is invoked when the class that has been
// decorated will be instantiate.In this example, I used the initializer function to call the performance.now() method, which allows
// me incur the cost of setting up the timer from the measurements made by the decorator.

// the output shows the effect of the initializer, with the time taken to initialize the timer now being seperated
// measuring individual method.

// Accumulating State Data :-

// Decorators can accumulate data, which is useful when the effect of decorators on multiple
// features must be combined.

type Config = {
	label?: string;
	time?: boolean;
	replacement?: Function;
};

const timings = new Map<string, { count: number; elapsed: number }>();

export function writeTimes() {
	[...timings.entries()].forEach((t) => {
		const average = (t[1].elapsed / t[1].count).toFixed(2);
		console.log(`${t[0]}, count: ${t[1].count}, time: ${average}ms`);
	});
}

export function time(config?: Config) {
	return function (method, ctx: ClassMethodDecoratorContext) {
		const methodName = config?.label ?? String(ctx.name);

		return function (this: any /*, args: any[]*/) {
			const start = performance.now();
			// if (config?.time) {
			// 	console.log(`${methodName} has started`);
			// }

			let result;
			if (config?.replacement) {
				result = config.replacement.call(this /*,...args*/);
			} else {
				result = method.call(this /*,...args*/);
			}

			if (config?.time) {
				const duration = performance.now() - start;

				if (timings.has(methodName)) {
					let data = timings.get(methodName);

					data.count++;
					data.elapsed += duration;
				} else {
					timings.set(methodName, {
						count: 1,
						elapsed: duration,
					});
				}
			}
			return result;
		};
	};
}

// The decorator uses Map to keep track of timing data for each method on which it is
// applied.Each replacement method created by a decorator adds its performance data to
// Map, accumulating data each time the replacement method is invoked.The Map is defined
// outside of factory function, decorator function and the replacement method function.
// with the effect that is a single Map is used for all data.

// The data is written out to the console by calling 'writeTimes' function.
