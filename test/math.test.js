import { expect, test } from "vitest";
import { add, multiply, negate } from "../src/math.js";

test("add", () => expect(add(2, 3)).toBe(5));
test("multiply", () => expect(multiply(2, 3)).toBe(6));
test("negate", () => expect(negate(3)).toBe(-3));
