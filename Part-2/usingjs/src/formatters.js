//@ts-nocheck

export function sizeFormatter (thing, count) {
    writeMessage(`The ${thing} has ${count} items`);
}

// Using 'JSDoc comments' to describe types

/**
 * Format something that has a money value
 * @param { string } thing - the name of the item
 * @param { number | string } cost - the value accociated with the item
 */
export function costFormatter (thing, cost) {
    if (typeof cost === "number") {
        writeMessage(`The ${thing} costs $${cost.toFixed(2)}`);
    } else {
        writeMessage(`The ${thing} costs $${cost}`)
    }
}

/**
 * To write a message to the console
 * @param {string} message - the message to write
 */
export function writeMessage(message) {
    console.log(message);
}

// the compiler relies entirely on type declaration file to describe the content of the formatters module.