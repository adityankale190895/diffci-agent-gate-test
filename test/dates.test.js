import { expect, test } from "vitest";
import { isWeekend } from "../src/dates.js";

test("saturday is a weekend", () => expect(isWeekend(new Date("2026-12-19T12:00:00Z"))).toBe(true));
test("monday is not", () => expect(isWeekend(new Date("2026-12-21T12:00:00Z"))).toBe(false));
