import { time } from "./methodDecorator.js";
import { message } from "./multiples.js";

export class City {
	constructor(public name: string, public population: number) {}

	// decorators are evaluated outside-in, so that the decorator closest to the
	// class feature excuted last
	@message("First Decorator") //1	// 4     // calls the replacement of second decorator
	@message("Second Decorator") //2  // 3   // calls the replacement of Third Decorator
	@message("Third Decorator") //3   // 2   // calls replacement of Fourth Decorator
	@message("Fourth Decorator") //4  //1   // calls get summary
	// To create the replacement method, The decorators are applied inside-out, so that
	// the function returned by the decorator closest to the class feature is applied first
	// and the result is passed to to next(outer) decorator.
	getSummary(): string {
		return `Name: ${this.name}, Population: ${this.population}`;
	}
}

// decorators can be applied tomultiple classes, and each will recieves it replacement
// method.

// First : (First Decortor: (Second Decorator: (Third Decorator: ((Fourth Decorator: (Name: London, Population: 8_982_000)))));
// Second : Second Decorator: (Third Decorator: ((Fourth Decorator: (Name: London, Population: 8_982_000)));
// third : Third Decorator: ((Fourth Decorator: (Name: London, Population: 8_982_000)));
// fourth : Fourth Decorator: (Name: London, Population: 8_982_000)
