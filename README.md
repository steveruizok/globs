# Globs

[Globs Designer](https://www.globs.design) is a browser-based vector editor for drawing curves between nodes. The canvas, code drafts and preferences are saved in local storage. Use **Copy SVG** to take a drawing into another editor.

## Local development

Use Node 22 and Yarn Classic.

```sh
nvm use
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000). No service credentials are required for local editing. The dev and build scripts copy the installed Monaco editor into a versioned directory in `public/monaco`.

## Sharing

Copy `.env.example` to `.env.local` to configure Supabase. Set `NEXT_PUBLIC_SUPABASE_URL` and a **public** publishable or anonymous key in `NEXT_PUBLIC_SUPABASE_KEY`. Never put a private or service-role key in the browser. Configure the database access policies before enabling sharing.

Shared snapshots include the drawing and its code. The `projects` table stores a generated `uuid`, a `name` and a JSON `document`. Set `NEXT_PUBLIC_BASE_API_URL` to the public origin for links and social metadata. Shared links open a read-only editor. Append `/clean` for just the drawing. Social images are rendered from the same SVG with Sharp.

## Checks

```sh
yarn typecheck
yarn lint
yarn cypress:run
yarn build
yarn start
```

With the production server running, run the browser checks from another terminal.

```sh
yarn cypress:run --config 'baseUrl=http://localhost:3000,specPattern=cypress/browser/**/*.ts'
```
