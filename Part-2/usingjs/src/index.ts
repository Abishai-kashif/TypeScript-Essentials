// import { SportProduct, SPORT } from "./product.js";
// import { Cart } from "./cart.js";
// import { sizeFormatter, costFormatter } from "./formatters.js"; // adding JS code to project

// const kayak = new SportProduct(1, "Kayak", 275, SPORT.Watersports);
// const hat = new SportProduct(2, "Hat", 22.1, SPORT.Running, SPORT.Watersports);
// const ball = new SportProduct(3, "Ball", 19.5, SPORT.Soccer);

// const cart = new Cart("Bob");

// cart.addProduct(kayak, 1);
// cart.addProduct(hat, 1);
// cart.addProduct(hat, 2);

// sizeFormatter("Cart", cart.ItemCount);
// costFormatter("Cart", cart.totalPrice);

// The examples in this books assumed that we are working in pure Typescript.Often, this
// won't be possible, because Typescript application uses some JS third party packages or
// because we need to work with Javascript code that has already been developed in earlier
// project.

// A project can contain TypeScript and JavaScript code side by side, requiring only changes
// to the TypeScript Compiler and some optional steps used to describe the types for
// JavaScript code.

// The compiler will locate the the JS file without difficulty but does'nt copy the code into
// 'dist' folder, which means that the Node.js can't locate the JS code at runtime

// Including JavaScript in the Compilation Process :-

// The TypeScript compiler uses the JavaScript files to resolve dependencies during compilation
// but does'nt include them in the output it generates.To change this behavior, set the 'allowJs'
// option in the tsconfig.json file to true

// This setting includes(allows) the JS file in the src folder in the compiler process.The JS file
// does'nt contain the TS features, but the compiler will transform the JS file to match the JS
// version specified by the 'target' property and the module format specified by the 'module' property

// Type-checking JavaScript Code :-

// The TS compiler can check JS code for common errors when the 'checkJs' configuration option is 'true'

// This feature is usefull only if you can modify the JS files to address the problems the compiler reports.
// We may have code that causes the Typescript compiler to report an error but can't be changed because it
// conforms to the requirement of the third party library.`If we have mix of the JS files that we can edit and
// those we cannot, then we can add comments to control the which JS files checked.`

// Describing Types Used In JavaScript Code :-

// The Compiler will incoporate JavaScript into a project, but there won't be static type information available.
// the compiler will do its best to infer types used in the JS code but will struggle and fallback to using 'any',
// especially for function parameters and results. Adding JS to project can create holes in type checking that undermines
// the benefits of using TS.The compiler won't determine the that 'costFormatter' function is assumes that it will receives
// a 'number' value, which can be seen by passing a string value.

// const kayak = new SportProduct(1, "Kayak", 275, SPORT.Watersports);
// const hat = new SportProduct(2, "Hat", 22.1, SPORT.Running, SPORT.Watersports);
// const ball = new SportProduct(3, "Ball", 19.5, SPORT.Soccer);

// const cart = new Cart("Bob");

// cart.addProduct(kayak, 1);
// cart.addProduct(hat, 1);
// cart.addProduct(hat, 2);

// sizeFormatter("Cart", cart.ItemCount);
// costFormatter("Cart", `${cart.totalPrice}`); // runtime error

// this issue can be ressolved by providing the compiler with type information that describe types for the
// JS code so that its use can be checked during compilation.

// there are two approaches to describe type for JS code to TS compiler :
// 1. Using JSDoc comments.
// 2. Using Type Declaration file.

// Using comments to describe types :-
// The TS compiler can obtain type information when it is included in JSDoc comments.JSDoc is a popular
// markup language used to anotate JS code as comments.

// JSDoc comments can use TS syntax to describe more complex types.

// Using Type Declaration file :-

// The Type Declaration files, provides a way to describe Type information for JS code TS without having to
// change the source code.

// The content of the declaration file mirrors those of the code files it describe. Each statement contains
// a declare keyword, which tells the that the statement describe types whose feature defined in its corresponing
// JS file.

// when the type declaration file is used, it must describe all features defined in its corresponding JS file
// that used by the application because it is only source of information used by the TS compiler, which is no longer
// examines the JS file. Any feature that is not described by declaration is not visible to TS compiler

// TIP: the TS compiler trusts that teh content of the type declaration file is acurrate, which means that we
// are responsible for ensuring that the types you select are supported by the JS code and that all of the features
// are implemented as you describe.

// import { SportProduct, SPORT } from "./product.js";
// import { Cart } from "./cart.js";
// import { sizeFormatter, costFormatter, writeMessage } from "./formatters.js";
// import debug from "debug";

// const kayak = new SportProduct(1, "Kayak", 275, SPORT.Watersports);
// const hat = new SportProduct(2, "Hat", 22.1, SPORT.Running, SPORT.Watersports);
// const ball = new SportProduct(3, "Ball", 19.5, SPORT.Soccer);

// const cart = new Cart("Bob");

// cart.addProduct(kayak, 1);
// cart.addProduct(hat, 1);
// cart.addProduct(hat, 2);

// sizeFormatter("Cart", cart.ItemCount);
// costFormatter("Cart", `${cart.totalPrice}`);
// // writeMessage("Test message");

// let db = debug("Example App", true);
// db.enabled = true;
// db("Message: %s", "Test message");

// Describing Third Party JavaScript Code :-
// type declaration files can also be used to describe the used features in third party JS code.

// don't write declarations for third party packages :-
// there is alot of reasons for not writing declaration files for the code of the other person
// But the most compelling reason not to create declaration file is that there is an excellent
// library of type declaration files for thousands of JS packages available through the
// Definetly Typed Project.

// Using Definitely Typed Declaration Files :-

// The Definetly Typed project provides declaration files for thousands of JS packages and is
// more reliable--and quicker--way to use TS with third party JS packages than creating your own
// declaration files.Definely Typed declaration files are installed using npm install(i).

// the name of the Definitely Typed package is '@types/' followed by the name of the package
// for which a description is required.For 'debug' package, for example, the name of the Definitely
// typed package is '@type/debug'.

// the compiler won't use the Definitely Typed declarations until the configuration is changed to
// stop the compiler from looking in the 'types' folder for the declaration file.

// NOTE : The configuration change is required because the project contains custom and Definitely Typed
// declaration files for the same package.This won't be problem in real projects, and you can use configuration
// settings to choose between custon and Definitely Typed declaration files for each package you use.

// the compiler looks in the 'node_modules/@types' folder, which contains folders that correspond to each packages
// for which there are declaration files.following the same pattern for custom files.
// the result is that the Definitely Typed declaration file is used, which provides a full  description of the API
// presented by the 'debug' package.

// import { SportProduct, SPORT } from "./product.js";
// import { Cart } from "./cart.js";
// import { sizeFormatter, costFormatter, writeMessage } from "./formatters.js";
// import debug from "debug";

// const kayak = new SportProduct(1, "Kayak", 275, SPORT.Watersports);
// const hat = new SportProduct(2, "Hat", 22.1, SPORT.Running, SPORT.Watersports);
// const ball = new SportProduct(3, "Ball", 19.5, SPORT.Soccer);

// const cart = new Cart("Bob");

// cart.addProduct(kayak, 1);
// cart.addProduct(hat, 1);
// cart.addProduct(hat, 2);

// sizeFormatter("Cart", cart.ItemCount);
// costFormatter("Cart", `${cart.totalPrice}`);

// let db = debug("Example App");
// db.enabled = true;
// db("Message: %s", "Test message");

// Using Packages that Includes Type Declarations :-
// As TS become more and more popular, packages has started to include type declaration files so that no
// additional download is required.

import { SportProduct, SPORT } from "./product.js";
import { Cart } from "./cart.js";
import { sizeFormatter, costFormatter, writeMessage } from "./tsFormatters.js";
import debug from "debug";
import chalk from "chalk";

const kayak = new SportProduct(1, "Kayak", 275, SPORT.Watersports);
const hat = new SportProduct(2, "Hat", 22.1, SPORT.Running, SPORT.Watersports);
const ball = new SportProduct(3, "Ball", 19.5, SPORT.Soccer);

const cart = new Cart("Bob");

cart.addProduct(kayak, 1);
cart.addProduct(hat, 1);
cart.addProduct(hat, 2);

sizeFormatter("Cart", cart.ItemCount);
costFormatter("Cart", `${cart.totalPrice}`);

console.log(chalk.greenBright("Formatted message"));

// console.log(chalk.notAColor("Formatted message"));

// Generating a Declaration File :-

// If your code is going to used by other projects, you can ask the compiler to generate a declaration file
// alongside pure JS. Which has the effect of preserving type information for TS programmers but still allows
// the project to be used as regular JS.

// The compiler won't generate a declaration file if the 'allowJs' is enabled

// When declaration property is true the compiler will generate a declaration file in the 'dist' folder that
// describes the features that are exported from each TS file.
