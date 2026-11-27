import { expect, it } from "vitest"
import { direct, piped } from "./locator"
const button = { tag: "button" }
const page = { children: [{ tag: "form", children: [button] }, { tag: "button" }] }
it("scopes the two-argument locator", () => expect(direct().all(page)).toEqual([button]))
it.fails("scopes the piped locator", () => expect(piped().all(page)).toEqual([button]))
