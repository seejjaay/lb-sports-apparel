import { Link } from 'react-router-dom'

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="logo" to="/" aria-label="LB Apparel — home" onClick={onClick}>
      <b>LB</b>
      <i>APPAREL</i>
    </Link>
  )
}
