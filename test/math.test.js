import { expect, test } from "vitest";
import { add, multiply, divide } from "../src/math.js";

test("add", () => expect(add(2, 3)).toBe(5));
test("multiply", () => expect(multiply(2, 3)).toBe(6));
test("divide", () => expect(divide(6, 3)).toBe(2));
test("divide by zero throws", () =>
  expect(() => divide(1, 0)).toThrow("Division by zero"));
