import { websiteLint } from './config/eslint-base.js'

export default websiteLint({
  vuePreset: 'recommended',
  ignoredPaths: ['coverage/**','.npm-cache/**'],
})
