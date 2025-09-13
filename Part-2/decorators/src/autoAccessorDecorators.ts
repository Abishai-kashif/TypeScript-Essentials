// Creating an Auto-Accessor Decorator :-
// the last type of decorators is applied to auto-accessor which combines
// the getter and setter in a single paramter.

// export function autolog(accessor: any, ctx: ClassAccessorDecoratorContext) {
// 	const name = String(ctx.name);
// 	return {
// 		get() {
// 			const result = accessor.get.call(this);
// 			console.log(`Auto-accessor ${name} get returned ${result}`);
// 			return result;
// 		},

// 		set(value) {
// 			console.log(`Auto-accessor ${name} set to ${value}`);
// 			accessor.set.call(this, value);
// 		},

// 		init(value) {
// 			console.log(`Auto-accessor initialized to ${value}`);
// 			return value;
// 		},
// 	};
// }

// The argument recieved by decorator is an object containing get, set function, which
// correspond to getter and setter created by the auto-accessor.
// The result from the decorator is an object with the get and set properties with
// replacement to the getter and setter function, along with an init property that is
// invoked when the decorated accessor is initialized and whose result is used to replace
// the initial value.The get, set and init properties all are optional, which means that
// decorator can define only properties for features it wishes to transform.

// TS provides build-in interfaces for describing auto-accessor with generic type parameter

export function autolog<This, ValueType extends number>(
	accessor: ClassAccessorDecoratorTarget<This, ValueType>,
	ctx: ClassAccessorDecoratorContext<This, ValueType>
): ClassAccessorDecoratorResult<This, ValueType> {
	const name = String(ctx.name);
	return {
		get() {
			const result = accessor.get.call(this);
			console.log(`Auto-accessor ${name} get returned ${result}`);
			return result;
		},

		set(value) {
			console.log(`Auto-accessor ${name} set to ${value}`);
			accessor.set.call(this, value);
		},

		init(initialValue) {
			console.log(`Auto-accessor initialized to ${initialValue}`);
			return initialValue;
		},
	};
}
