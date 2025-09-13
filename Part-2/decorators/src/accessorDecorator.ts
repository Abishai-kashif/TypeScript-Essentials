// accessor decorators are similer to method decorator because getter and setters are
// funcions.
// export function log(
// 	accessor: any,
// 	ctx: ClassSetterDecoratorContext | ClassGetterDecoratorContext
// ) {
// 	const name = String(ctx.name);
// 	return function (this: any, ...args: any[]) {
// 		if (ctx.kind === "getter") {
// 			const result = accessor.call(this); // without args same result because it's just getter.
// 			console.log(`${name} get returned ${result}`);
// 			return result;
// 		} else {
// 			console.log(`${name} set to ${args}`);
// 			return accessor.call(this, ...args);
// 		}
// 	};
// }

// adding generic type parameter to accessor decorator and overloads

// // overloads
// export function log<This, ValueType extends number>(
// 	setter: (ValueType) => void,
// 	ctx: ClassSetterDecoratorContext<This, ValueType>
// ): (ValueType) => void;

// export function log<This,Accessors extends () => ValueType | , ValueType extends number>(
// 	getter: () => ValueType,
// 	ctx: ClassGetterDecoratorContext
// ): () => ValueType;

// decorator function type overload to describe the relation between the function's first and second parameter
export function log<This, ValueType extends number>(
	setter: (ValueType) => void,
	ctx: ClassSetterDecoratorContext<This, ValueType>
): (ValueType) => void;

export function log<This, ValueType extends number>(
	getter: () => ValueType,
	ctx: ClassGetterDecoratorContext
): () => ValueType;

// implementation
export function log<This, ValueType extends number>(
	accessor: any,
	ctx: ClassGetterDecoratorContext | ClassSetterDecoratorContext
) {
	const name = String(ctx.name);
	return function (this: any, ...args: any[]) {
		if (ctx.kind === "setter") {
			const result = accessor.call(this); // without args same result because it's just getter.
			console.log(`${name} get returned ${result}`);
			return result;
		} else {
			console.log(`${name} set to ${args}`);
			return accessor.call(this, ...args);
		}
	};
}

// the decorator can be applied to getter and setters, each of them requires a different
// combination of types.The simplest way to describe that combination of types to TS
// compiler is to use function type overloads, which allows me to describe the type of the
// accessor and their context object.
