import type { Locator } from "@effect/ui/testing"
import { direct, piped } from "./locator"

function tree(element: Element): Locator.Node {
  return { tag: element.localName, children: Array.from(element.children, tree) }
}
document.querySelector("#run")!.addEventListener("click", () => {
  const page = tree(document.body)
  for (const [id, make] of [["direct", direct], ["pipe", piped]] as const) {
    const output = document.getElementById(id)!
    try { output.textContent = make().all(page).length + " matches" }
    catch (error) { output.textContent = String(error) }
  }
})
