# Brevly Guide

Public documentation for [Brevly](https://brevly.app), event registration and ride tracking for cycling brevets. Published at [docs.brevly.app](https://docs.brevly.app).

## What's inside

- **Guides by role:** [riders](src/content/docs/riders), [club organizers](src/content/docs/organizers) and [regional coordinators](src/content/docs/regions).
- **Core concepts and FAQ:** the words Brevly uses, and quick answers.
- **API reference:** generated from the [public OpenAPI spec](https://brevly.app/api/openapi.yaml), English only.
- **Languages:** English (default), Russian (`/ru/`) and Belarusian (`/be/`).
- **For agents:** every page is also served as Markdown, plus `/llms.txt` and `/llms-full.txt`.

## Local development

Requires Node 22.12 or later.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into dist/
npx @cloudflare/nimbus-docs check
```

## Contributing

Fixes and improvements to the docs are welcome: open an issue or a pull request.

- Pages are Markdown or MDX in `src/content/docs/` (English), `src/content/ru/` and `src/content/be/`. A translation uses the same relative path as its English page.
- Write for end users: plain language, no internal terms. Riders, organizers and regional coordinators are the audiences.
- `src/api/openapi.yaml` is a copy of the live spec. Don't edit it by hand.
- Run the build and `check` before opening a pull request.

Project conventions, including the custom multilingual setup, are in [AGENTS.md](AGENTS.md).

## Built with

[Nimbus Docs](https://nimbus-docs.com) (Astro), deployed as a Cloudflare Worker.
