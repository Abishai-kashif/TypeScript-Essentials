// 'Field Decorators' can change the initial value of the class property.

// export function double(notUsed: any, ctx: ClassFieldDecoratorContext) {
// 	return function (value) {
// 		return value * 2;
// 	};
// }

// the field decorator returns a function that recieves a initial value of the field
// on which decorator has been applied and returns the transformed value.

// introducing the generic type parameters for field decorator

export function double<This, FieldType extends number>(
	notUsed: any,
	ctx: ClassFieldDecoratorContext<This, FieldType>
) {
	return function (initialValue: FieldType) {
		return initialValue * 2;
	};
}

// the This and FieldType type paramters allows me constrain the class and the field on which
// the decorator can be applied.
