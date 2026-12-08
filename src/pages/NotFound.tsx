import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container mx-auto px-6 pb-24 pt-40 text-center">
      <span className="section-label">404</span>
      <h1 className="mt-3 text-4xl font-bold">Page not found</h1>
      <Link to="/" className="btn-hero mt-8 h-11 px-6">Back to home</Link>
    </section>
  )
}
