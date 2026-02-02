import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

type Global = keyof Config['globals']

/**
 * Fetch a global document from Payload.  The `depth` parameter controls how deeply
 * nested relationships are populated.  A default depth of `1` ensures that
 * relationship fields (like page references within nav items) are included in
 * the returned document.  Without a non-zero depth, these nested documents
 * remain unpopulated and arrays like `navItems` may appear empty.  See
 * GitHub discussion: https://github.com/payloadcms/payload/issues/9285#issuecomment-1830877950
 */
async function getGlobal<T extends Global>(slug: T, depth = 1) {
  const payload = await getPayload({ config: configPromise })

  const global = await payload.findGlobal({
    slug,
    depth,
  })

  return global
}

/**
 * Return an `unstable_cache` function that wraps `getGlobal`.  The cache key is
 * based solely on the slug because Payload tags the returned document
 * appropriately.  Pass a depth of `1` by default for the same reasons
 * outlined above.
 */
export const getCachedGlobal = <T extends Global>(slug: T, depth = 1) =>
  unstable_cache(async () => getGlobal<T>(slug, depth), [slug], {
    tags: [`global_${slug}`],
  })
