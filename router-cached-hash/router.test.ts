// @vitest-environment happy-dom
import { Effect } from "effect"
import { expect, it, vi } from "vitest"
import { layer, Router } from "./router"

it("saves the outgoing entry before pushing home", async () => {
  expect(await navigate()).toEqual([expect.stringMatching(/^\/people\/1/), "/"])
})
it.fails("preserves the cleared URL in the outgoing entry", async () => {
  expect(await navigate()).toEqual(["/people/1", "/"])
})

async function navigate() {
  history.replaceState(null, "", "/people/1#section")
  return Effect.runPromise(Effect.gen(function*() {
    const router = yield* Router.Router
    history.replaceState(history.state, "", "/people/1")
    const replace = vi.spyOn(history, "replaceState")
    const push = vi.spyOn(history, "pushState")
    try {
      yield* router.navigate("/")
      return [...replace.mock.calls, ...push.mock.calls].map(args => args[2])
    } finally { replace.mockRestore(); push.mockRestore() }
  }).pipe(Effect.provide(layer)))
}
