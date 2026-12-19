import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { dataset, projectId } from './env'
import { schemaTypes } from './schemaTypes'
import { singletonTypes, structure } from './structure'

export default defineConfig({
  name: 'unifiedChampionsClub',
  title: 'Unified Champions Club',
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Les documents uniques et les pages légales ne se créent pas depuis le menu « + ».
    templates: templates => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType) && schemaType !== 'legalPage'),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType) || schemaType === 'legalPage'
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
})
