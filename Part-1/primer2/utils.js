import { calculateTax } from "./tax.js";

export function printDetails(product) {
    let taxedPrice = calculateTax(product.price);
    console.log(`Name: ${product.name}, Taxed price: ${taxedPrice}`);
}

export function applyDiscount(product, discount = 5) {
    return (product.price -= discount);
}
