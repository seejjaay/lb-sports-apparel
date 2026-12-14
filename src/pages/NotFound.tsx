import Button from '../components/Button'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1>This page is blank.</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Button to="/">Back home</Button>
      </div>
    </section>
  )
}
