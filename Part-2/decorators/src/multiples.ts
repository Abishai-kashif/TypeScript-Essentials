// Multiple decorators can be applied to class features, but care must be taken to ensure
// that the order in which they are executed is understood.

export function message(message: string) {
	console.log(`Factory function: ${message}`);
	return function (method: any, ctx: ClassMemberDecoratorContext) {
		console.log(`Get replacement: ${message}`);
		return function (this: any /*, args: any[]*/) {
			return `${message}: (${method.call(this /*, args*/)})`;
		};
	};
}

// now I can how the replacement function is created by the inner most decorator
// and is passed as a input to the outer most decorator.
