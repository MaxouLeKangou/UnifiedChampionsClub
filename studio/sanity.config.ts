import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { schemaTypes } from './schemaTypes'
import { dataset, projectId } from './env'

export default defineConfig({
  name: 'unifiedChampionsClub',
  title: 'Unified Champions Club',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: schemaTypes },
})
