console.log("Welcome to the Bun TypeScript hello world program!");

const name = prompt("What is your name?");
const age = prompt("How old are you?");

console.log(`Hello, ${name ?? "friend"}!`);
console.log(`At ${age ?? "any age"}, learning to code is a great adventure.`);
