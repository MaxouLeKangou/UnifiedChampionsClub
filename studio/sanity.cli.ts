import { defineCliConfig } from 'sanity/cli'

import { dataset, projectId } from './env'

export default defineCliConfig({
  api: { projectId, dataset },
  // Les types des requêtes du site sont générés depuis ces schémas.
  typegen: {
    path: '../frontend/app/queries/**/*.ts',
    schema: 'schema.json',
    generates: '../frontend/app/types/sanity.types.ts',
  },
})
