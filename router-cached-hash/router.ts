import { Route, Router } from "@effect/ui"
import { BrowserRouter } from "@effect/ui/html"
import { Schema } from "effect"

export const routes = Route.union({
  Home: Route.make("/"),
  Person: Route.make("/people/:id", { params: { id: Schema.Number } })
})
export const layer = BrowserRouter.layer({ routes, base: "/" })
export { Router }
