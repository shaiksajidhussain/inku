import { Link } from 'react-router-dom'
import { assetUrl, site } from '../config/site'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label={`${site.name} home`}>
      {/* Replaceable: public/assets/brand/inku-logo.svg */}
      <img src={assetUrl('brand/inku-logo.svg')} alt="" width={32} height={32} className="h-8 w-8 rounded-[10px]" />
      <span className="font-display text-xl tracking-[0.18em]">{site.name}</span>
    </Link>
  )
}
