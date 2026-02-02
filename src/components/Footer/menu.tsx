import type { Footer } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import React from 'react'

interface Props {
  menu: Footer['navItems']
}

export function FooterMenu({ menu }: Props) {
  if (!menu?.length) return null

  return (
    <nav>
      <ul>
        {menu.map((item, index) => {
          /*
           * Use the item id if present; otherwise fall back to the index to
           * ensure each list element has a stable key. Without this fallback
           * React may not render items with undefined keys in development.
           */
          const key = item?.id ?? `footer-menu-item-${index}`
          return (
            <li key={key}>
              <CMSLink appearance="link" {...item.link} />
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
