import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'e43jo4a0',
    dataset: 'production'
  },
  /** painel publicado em https://garagem-aldrighi.sanity.studio (npm run deploy) */
  studioHost: 'garagem-aldrighi',
  deployment: {
    appId: 'x3j016q5vxqz49cmcfi0bm11',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: false,
  },
})
