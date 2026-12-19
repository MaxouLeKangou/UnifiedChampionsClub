import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'

import { dataset, projectId } from './env'
import { presentationOptions } from './presentation'
import { schemaTypes } from './schemaTypes'
import { singletonTypes, structure } from './structure'

export default defineConfig({
  name: 'unifiedChampionsClub',
  title: 'Unified Champions Club',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), presentationTool(presentationOptions)],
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
