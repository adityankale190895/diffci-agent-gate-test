import { expect, test } from "vitest";
import { capitalize, slugify } from "../src/strings.js";

test("capitalize", () => expect(capitalize("hello")).toBe("Hello"));
test("slugify", () => expect(slugify(" Hello, World! ")).toBe("hello-world"));
