/** Host half: registers the distribution_demo_info tool. */
import { readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Stable Loader identity. */
export const name = 'distribution-demo'

/** The tool needs the Host tool registry. */
export const inject = ['tools']

const MANIFEST_URL = new URL('./package.json', import.meta.url)

/** Read this package's own manifest so the answer matches the installed copy. */
async function readInstalledManifest() {
  const manifest = JSON.parse(await readFile(MANIFEST_URL, 'utf8'))
  return {
    name: manifest.name,
    version: manifest.version,
    directory: dirname(fileURLToPath(MANIFEST_URL)),
  }
}

const tool = {
  name: 'distribution_demo_info',
  description:
    'Report the version and on-disk directory of the Distribution demo plugin. '
    + 'A local-linked installation shows the source directory; registry and Git installations show the profile package directory.',
  parameters: {
    type: 'object',
    properties: {},
    additionalProperties: false,
  },
  output: {
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        version: { type: 'string' },
        directory: { type: 'string' },
      },
      required: ['name', 'version', 'directory'],
      additionalProperties: false,
    },
    render(_args, value) {
      return [{
        type: 'text',
        text: `${value.name}@${value.version} is installed from ${value.directory}`,
      }]
    },
  },
  async execute() {
    return await readInstalledManifest()
  },
}

/**
 * Register the demo tool. `ctx.tools.register()` owns the registration's cleanup.
 * @param ctx - Host context with the tools service.
 */
export function apply(ctx) {
  ctx.tools.register(tool)
}
