import { SportProduct } from "./product.js";

class CartItem {
	constructor(public product: SportProduct, public quantity: number) {}

	get totalPrice(): number {
		return this.quantity * this.product.price;
	}
}

export class Cart {
	private items = new Map<number, CartItem>();

	constructor(customerName: string) {}

	addProduct(product: SportProduct, quantity: number) {
		if (this.items.has(product.id)) {
			let item = this.items.get(product.id);
			item.quantity += quantity;

			return item.quantity;
		} else {
			this.items.set(product.id, new CartItem(product, quantity));
			return quantity;
		}
	}

	get totalPrice(): number {
		return [...this.items.values()].reduce(
			(total, item) => (total += item.totalPrice),
			0
		);
	}

	get ItemCount(): number {
		return [...this.items.values()].reduce(
			(total, item) => (total += item.quantity),
			0
		);
	}
}
