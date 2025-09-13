import { sum } from "./calc.js";

let printDMessage = (msg: string): void => {
	console.log(`Message: ${msg}`);
};

let message = "Hello, TypeScript";
printDMessage(message);

debugger;

let total: number = sum(100, 200, 300);
console.log(`Total: ${total}`);
