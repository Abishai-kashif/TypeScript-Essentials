export function sum(...vals: number[]): number {
	return vals.reduce((total, curr) => (total += curr)) + 10;
}
