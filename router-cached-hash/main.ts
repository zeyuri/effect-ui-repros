import { Effect } from "effect"
import { layer, Router } from "./router"

let cleared = false
function log(action: string) {
  const entry = document.createElement("li")
  const label = document.createElement(cleared && location.hash === "#section" ? "mark" : "span")
  label.textContent = action + " → " + location.pathname + location.search + location.hash
  entry.append(label)
  document.querySelector("#log")!.append(entry)
}
for (const method of ["pushState", "replaceState"] as const) {
  const original = history[method].bind(history)
  history[method] = (...args) => { original(...args); log(method) }
}
const button = (id: string) => document.querySelector<HTMLButtonElement>("#" + id)!
log("Load")
document.querySelector("#start")!.addEventListener("click", event => {
  event.preventDefault()
  // A fresh router must capture the start URL, including its fragment.
  history.pushState(null, "", "/people/1#section")
  location.reload()
})
Effect.runFork(Effect.gen(function*() {
  const router = yield* Router.Router
  button("clear").disabled = location.pathname + location.hash !== "/people/1#section"
  button("clear").onclick = () => {
    history.replaceState(history.state, "", location.pathname)
    cleared = true
    button("clear").disabled = true
    button("navigate").disabled = false
  }
  button("navigate").onclick = async () => {
    await Effect.runPromise(router.navigate("/"))
    button("navigate").disabled = true
    button("back").disabled = false
  }
  button("back").onclick = () => { button("back").disabled = true; history.back() }
  window.addEventListener("popstate", () => log("Back"))
  yield* Effect.never
}).pipe(Effect.provide(layer)))
