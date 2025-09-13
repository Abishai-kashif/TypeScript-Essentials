import { createElement } from "./tools/jsxFactory";
import { Product, Order } from "./data/entities";
import { AbstractDataSource } from "./data/abstractDataSource";
import { ProductList } from "./productList";

export class HtmlDisplay {
	getContent(): HTMLElement {
		let elem = document.createElement("h3");
		elem.innerHTML = "DOM Display";
		return elem;
	}
}
