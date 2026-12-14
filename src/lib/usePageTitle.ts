import { useEffect } from 'react'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} — LB Apparel`
      : 'LB Apparel — Custom Sports Apparel'
  }, [title])
}
