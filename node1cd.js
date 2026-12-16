#!/usr/bin/env node
"use strict";

const operations = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => {
    if (b === 0) throw new Error("Division by zero.");
    return a / b;
  },
  pow: (a, b) => Math.pow(a, b),
  mod: (a, b) => {
    if (b === 0) throw new Error("Modulo by zero.");
    return a % b;
  },
};

const aliases = {
  "+": "add", "-": "sub", x: "mul", "*": "mul",
  "/": "div", "^": "pow", "**": "pow", "%": "mod",
};

const [rawA, rawOp, rawB, ...rest] = process.argv.slice(2);

if (rawA === undefined || rawB === undefined || rest.length) {
  console.error("Usage: node calc.js <num1> <add|sub|mul|div|pow|mod> <num2>");
  process.exit(1);
}

const a = Number(rawA);
const b = Number(rawB);
if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error("Error: both operands must be numbers.");
  process.exit(1);
}

const op = operations[aliases[rawOp] || rawOp];
if (!op) {
  console.error(`Error: unknown operation "${rawOp}".`);
  process.exit(1);
}

try {
  console.log(op(a, b));
} catch (e) {
  console.error(`Error: ${e.message}`);
  process.exit(1);
}
