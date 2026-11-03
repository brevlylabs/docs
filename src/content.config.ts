import { defineCollection } from "astro:content";
// `z` re-exported from `astro:content` is deprecated; import it from
// `astro/zod` (the pattern nimbus-docs' own schema helpers document).
import { z } from "astro/zod";
import {
  apiCollection,
  docsCollection,
  partialsCollection,
} from "@cloudflare/nimbus-docs/content";

export const collections = {
  docs: defineCollection(
    docsCollection({
      schemaFields: {
        // Nimbus docs are agent-friendly by default. Set `audience: human`
        // to flag a page that's written primarily for human readers.
        audience: z.literal("human").optional(),
      },
    }),
  ),
  // Translations: one collection per language, served at /ru/ and /be/
  // (see src/pages/ru, src/pages/be). English is the default `docs` collection.
  ru: defineCollection(docsCollection({ base: "ru" })),
  be: defineCollection(docsCollection({ base: "be" })),
  partials: defineCollection(partialsCollection()),
  // The API reference, generated from the `api` entry in astro.config.ts.
  api: defineCollection(apiCollection()),
};
