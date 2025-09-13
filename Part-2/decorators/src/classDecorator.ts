// Creating a Class Decorator :-

// class decorators can be applied to entire class, and the common use for this type of
// decorators is to perform transformation by creating subclass that adds new features.
// Class decorators requires generic type parameter to provide typescript compiler with
// enough information to avoid errors.

// export function serialize<T extends new (...args: any) => any>(
// 	originalClass: T,
// 	ctx: ClassDecoratorContext
// ) {
// 	const className = String(ctx.name);

// 	return class extends originalClass {
// 		serialize() {
// 			console.log(`${className}: ${JSON.stringify(this)}`);
// 		}
// 	};
// }

// the important part in the generic type parameter is the constrain, without it
// typescript compiler produce an error because the type of the replacement class
// does'nt match the original class.The decorator adds a method named 'serialize'
// which writes out the class name and the JSON representation of the object on which
// the method is called.

// One drawback of the class decorators is they don't change the definition of the type
// they transforms, which means 'serialize' method added by the decorator does'nt become
// the part of Product class.

// One way to improve our class decorator is to provide an interface and a type pridicate
// function for type guarding .

export function serialize<T extends new (...args: any) => any>(
	originalClass: T,
	ctx: ClassDecoratorContext
) {
	const className = String(ctx.name);

	return class extends originalClass implements serializable {
		serialize() {
			console.log(`${className}: ${JSON.stringify(this)}`);
		}
	};
}

export interface serializable {
	serialize(): void;
}

export function isSerializable(target): target is serializable {
	return typeof target.serialize === "function";
}

// the serializable interface and its type guard provides a type safe access to the
// 'serialize' method on object created on the class transformed by a decorator
