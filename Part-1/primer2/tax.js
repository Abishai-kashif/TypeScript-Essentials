// export default function (price) {
//     return Number(price) * 1.2;
// }
// by default the content of the file is private & should be explicitly exported using export keyword
// the default keyword followed by the export keyword denotes that the 'tax.js' file only exports one feature

// Exporting a named feature :

// export function calculateTax(price) {
//     return Number(price) * 1.2;
// }
// func is exported using name & no longer using default keyword.

// A module can export named & default features :

export function calculateTax(price) {
    return Number(price) * 1.2;
}

export default function calcTaxandSum(...prices) {
    return prices.reduce((sum, price) => (sum += calculateTax(price)), 0);
}
// this is the core feature of in react where the important feature is the default export & named are export.
