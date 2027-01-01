import { expect, test } from "vitest";
import { add, modulo, multiply } from "../src/math.js";

test("add", () => expect(add(2, 3)).toBe(5));
test("multiply", () => expect(multiply(2, 3)).toBe(6));
test("modulo", () => expect(modulo(7, 3)).toBe(1));
