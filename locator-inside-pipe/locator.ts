import { Locator } from "@effect/ui/testing"
import { pipe } from "effect"

export const direct = () => Locator.inside(Locator.tag("form"), Locator.tag("button"))
export function piped(): Locator.Locator {
  // @ts-expect-error The snapshot only declares the two-argument signature.
  return pipe(Locator.tag("button"), Locator.inside(Locator.tag("form")))
}
