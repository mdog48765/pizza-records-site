# React + Vite

## Local development

From the `pizza-records` directory, run `npm ci` to install dependencies and `npm run dev` to start the site. From the parent `Projects/Dev` directory, start it with `npm --prefix pizza-records run dev`. Open the local URL Vite prints.

## Updating the Shows section

Edit `src/shows.json` to add or update a show. Copy an existing entry, give it a unique `id`, and use `YYYY-MM-DD` for the date. The `time`, `cost`, `ageRequirement`, `venue`, and `details` fields are displayed as written. Upcoming shows appear in the order listed in the file.

Keep past shows in `src/shows.json` so they can appear in **Previous Shows**. A show moves there at the start of the next day in Jacksonville, Illinois. The section displays the three most recent past shows, newest first, without ticket buttons.

Put the flyer in `public/shows/` and set `flyer` to its filename. Add a `ticketUrl` with the full purchase link to display **Buy Tickets**. Leave it out or set it to an empty string to display the disabled **Tickets at the Door Only** button. Use `[]` when there are no shows to list. Rebuild and redeploy the site to publish your edits.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
