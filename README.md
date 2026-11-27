# Effect UI repros

Both apps use Effect 4.1.6 and the Effect UI snapshot at `22128c656d2aa86ced33a2d28abe1e226de52bad`.

## Locator.inside in a pipe

Run both calls on the buttons in the form. The two-argument call finds two buttons. The piped call throws while constructing the locator.

[Open in StackBlitz](https://stackblitz.com/github/zeyuri/effect-ui-repros/tree/main/locator-inside-pipe) · [Fix branch](https://github.com/zeyuri/effect-ui/tree/fix/locator-inside-pipe)

Live: https://locator-inside-pipe.ze-c46.workers.dev

## BrowserRouter and a cleared fragment

Start at `/people/1#section` and follow the three steps. The router writes the cleared fragment back before pushing the home entry. Back restores the fragment.

[Open in StackBlitz](https://stackblitz.com/github/zeyuri/effect-ui-repros/tree/main/router-cached-hash) · [Fix branch](https://github.com/zeyuri/effect-ui/tree/fix/router-cached-hash)

Live: https://router-cached-hash.ze-c46.workers.dev

## Run locally

In either folder, run `npm install && npm run dev`. Run `npm test` for the control and the expected failure. Each `it.fails` describes the intended behavior.

## Deploy

Set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in the environment. From the repository root, run `./deploy.sh`. Each app gets its own workers.dev hostname and uses the root path. The SPA fallback serves the router's deep link.
