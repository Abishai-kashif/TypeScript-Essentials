// these two interfaces describes basic features of the Debug API
declare interface Debug {
	(namespace: string): Debugger;
}

declare interface Debugger {
	(...args: string[]): void;
	enabled: boolean;
}

// the last two statements are required to represent the exports from the package to TS
declare var debug: Debug & { default: Debug };

export = debug;
